// server/controllers/listingController.js
import Listing from "../models/Listing.js";

// GET all listings
export const getListings = async (req, res) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// GET single listing (singular)
export const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: "Not found" });
    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// CREATE listing
export const createListing = async (req, res) => {
  try {
    // normalize images if client sends image or images
    const payload = { ...req.body };
    if (Array.isArray(payload.image) && !Array.isArray(payload.images)) {
      payload.image = String(payload.image[0] ?? "");
    }
    if (!Array.isArray(payload.images)) {
      if (payload.image) payload.images = [String(payload.image)];
      else payload.images = payload.images || [];
    }

    const newListing = await Listing.create(payload);
    res.status(201).json(newListing);
  } catch (err) {
    console.error("createListing error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// UPDATE listing
export const updateListing = async (req, res) => {
  try {
    const updated = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// DELETE listing
export const deleteListing = async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
