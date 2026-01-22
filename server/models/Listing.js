// server/models/Listing.js
import mongoose from "mongoose";

const ListingSchema = new mongoose.Schema({
  title: { type: [String], required: true },
  price: Number,
  nights: Number,
  rating: Number,
  images: { type: [String], default: [] }, // preferred shape for frontend
  image: String, // optional legacy field
  heading: { type: [String], required: true },
  location: String,
  city: { type: String }, // e.g. Varanasi, Hyderabad, Delhi, Mumbai
  description: String,
  guests: Number,
  bedrooms: Number,
  beds: Number,
  bathrooms: Number,
  hostName: String,
  hostSince: String,
  ownerEmail: String, // email of user who created this listing
  amenities: [String],
  review: [String]
}, { timestamps: true });

export default mongoose.model("Listing", ListingSchema);
