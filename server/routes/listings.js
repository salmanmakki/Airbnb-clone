// server/routes/listings.js
import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Listing from '../models/Listing.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinary.js';

const router = express.Router();

// GET all listings
router.get('/', async (req, res) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    console.error('Error fetching listings:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET single listing by id
router.get('/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.json(listing);
  } catch (err) {
    console.error('Error fetching listing by id:', err);
    res.status(500).json({ error: 'Server error' });
  }
});
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Create multer instance with file filter
// Allow common web image formats so users can upload from phones, etc.
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB per file
  fileFilter: (req, file, cb) => {
    const allowed = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/avif'
    ];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (jpeg, png, gif, webp, avif) are allowed'));
    }
  }
});

// Create a new listing
router.post('/', upload.array('images', 10), async (req, res) => {
  try {
    const { 
      title, 
      heading,
      description, 
      price, 
      location, 
      city,
      guests, 
      bedrooms, 
      beds, 
      bathrooms, 
      amenities,
      hostName,
      hostSince,
      ownerEmail,
    } = req.body;

    // Upload images to Cloudinary
    const imageUrls = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          const { url } = await uploadToCloudinary(file);
          imageUrls.push(url);
        } catch (uploadError) {
          console.error('Error uploading image:', uploadError);
          // Continue with other images even if one fails
        }
      }
    }

    // Basic auth guard: require ownerEmail so only logged-in users can create listings
    if (!ownerEmail) {
      return res.status(401).json({
        success: false,
        error: 'Login required to create a listing',
      });
    }

    // Create new listing
    const newListing = new Listing({
      title: [title],
      heading: [heading || title],
      description,
      price: parseFloat(price),
      location,
      city: city || null,
      guests: parseInt(guests, 10),
      bedrooms: parseInt(bedrooms, 10),
      beds: parseInt(beds, 10),
      bathrooms: parseFloat(bathrooms),
      amenities: Array.isArray(amenities) ? amenities : [amenities].filter(Boolean),
      images: imageUrls,
      hostName: hostName || 'Anonymous Host',
      hostSince: hostSince || new Date().toLocaleDateString('en-US', { year: 'numeric' }),
      ownerEmail,
      rating: 5, // Default rating
      nights: 0, // Initialize nights booked to 0
    });

    await newListing.save();
    
    res.status(201).json({ 
      success: true, 
      listing: newListing,
      message: 'Listing created successfully!' 
    });
  } catch (error) {
    console.error('Error creating listing:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create listing',
      message: error.message,
    });
  }
});

// ... [rest of the code remains the same until the update route]

// Update a listing (only owner can edit)
router.put('/:id', upload.array('images', 10), async (req, res) => {
  try {
    const { requesterEmail } = req.body || {};

    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ 
        success: false, 
        error: 'Listing not found' 
      });
    }

    // Require login + ownership, same as delete route
    if (!requesterEmail || listing.ownerEmail !== requesterEmail) {
      return res.status(403).json({
        success: false,
        error: 'Not allowed to edit this listing',
      });
    }

    // Handle image updates
    if (req.files && req.files.length > 0) {
      const newImageUrls = [];
      for (const file of req.files) {
        try {
          const { url } = await uploadToCloudinary(file);
          newImageUrls.push(url);
        } catch (uploadError) {
          console.error('Error uploading new image:', uploadError);
        }
      }
      listing.images = [...listing.images, ...newImageUrls];
    }

    // Update other fields
    const updatableFields = [
      'title', 'description', 'price', 'location', 'city',
      'guests', 'bedrooms', 'beds', 'bathrooms', 'amenities'
    ];

    updatableFields.forEach(field => {
      if (req.body[field] !== undefined) {
        if (field === 'title') {
          listing.title = [req.body[field]];
          listing.heading = [req.body[field]]; // Update heading when title changes
        } else if (field === 'amenities') {
          listing.amenities = Array.isArray(req.body[field]) 
            ? req.body[field] 
            : [req.body[field]].filter(Boolean);
        } else if (['guests', 'bedrooms', 'beds'].includes(field)) {
          listing[field] = parseInt(req.body[field], 10);
        } else if (field === 'bathrooms') {
          listing[field] = parseFloat(req.body[field]);
        } else if (field === 'price') {
          listing[field] = parseFloat(req.body[field]);
        } else {
          listing[field] = req.body[field];
        }
      }
    });

    await listing.save();
    res.status(200).json({ success: true, listing });
  } catch (error) {
    console.error('Error updating listing:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to update listing',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Delete a listing
router.delete('/:id', async (req, res) => {
  try {
    const { requesterEmail } = req.body || {};

    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ 
        success: false, 
        error: 'Listing not found' 
      });
    }

    // Require login + ownership: requesterEmail must match ownerEmail exactly
    if (!requesterEmail || listing.ownerEmail !== requesterEmail) {
      return res.status(403).json({
        success: false,
        error: 'Not allowed to delete this listing',
      });
    }

    await listing.deleteOne();

    // Delete images from Cloudinary
    if (listing.images && listing.images.length > 0) {
      for (const imageUrl of listing.images) {
        try {
          const publicId = imageUrl.split('/').pop().split('.')[0];
          await deleteFromCloudinary(publicId);
        } catch (error) {
          console.error('Error deleting image from Cloudinary:', error);
        }
      }
    }

    res.status(200).json({ 
      success: true, 
      message: 'Listing deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting listing:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to delete listing',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

export default router;