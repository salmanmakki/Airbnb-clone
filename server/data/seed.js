import mongoose from "mongoose";
import dotenv from "dotenv";
import Listing from "../models/Listing.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected to Atlas"))
  .catch((err) => console.log(err));

const seedData = [
  {
    title: [
      "Riverside Heritage Stay.Varanasi",
      "Premium City View Suite.Hyderabad",
      "Modern Central Apartment.Delhi",
      "Luxury High-Rise Studio.Mumbai",
    ],
    price: 11339,
    nights: 2,
    rating: 5.0,
    images: [
      "/assets/img1.jpg",
      "/assets/img11.avif",
      "/assets/img12.avif",
      "/assets/img13.avif",
      "/assets/img14.avif",
    ],
    heading: [
      "Ganga View Retreat — Experience Peace in Varanasi",
      "Skyline Hyderabad — Live Above the City Lights",
      "Delhi Comfort Suites — Feel the Heart of the Capital",
      "Mumbai Coastal Haven — Find Your Joy by the Sea",
    ],
    hostName:"Alex Johnson",
    hostSince:"Joined in 2018",
  },
  {
    title: [
      "Ganga View Budget Flat.Varanasi",
      "Comfort Flat Near Hitech City.Hyderabad",
      "Affordable Flat Near Connaught Place.Delhi",
      "Sea Breeze Budget Flat.Mumbai",
    ],
    price: 3196,
    nights: 2,
    rating: 4.95,
    images: [
      "/assets/img2.jpg",
      "/assets/img21.avif",
      "/assets/img22.avif",
      "/assets/img23.avif",
      "/assets/img24.avif",
    ],
    heading: [
      "Varanasi Heritage Flat — Stay Close to the Ghats",
      "Hyderabad City Flat — Smart, Simple, Stylish",
      "Delhi Urban Flat — Where Convenience Meets Comfort",
      "Mumbai Budget Flat — Cozy Living Near the Sea Breeze",
    ],
    hostName:"lex Johnson",
    hostSince:"Joined in 2019",
  },
  {
    title: [
      "Budget Hostel Near BHU.Varanasi",
      "Backpackers Hostel Near Gachi.Hyderabadbowli",
      "Backpackers Hostel Paharganj.Delhi",
      "Travellers Hostel Colaba.Mumbai",
    ],
    price: 15000,
    nights: 3,
    rating: 4.8,
    images: [
      "/assets/img3.jpg",
      "/assets/img31.avif",
      "/assets/img32.avif",
      "/assets/img33.avif",
      "/assets/img34.avif",
    ],
    heading: [
      "Kashi Homestay — Soak in the Spiritual Vibes of Varanasi",
      "Charminar Homestay — Culture, Comfort, Convenience",
      "India Gate Homestay — Experience Calm in the Capital",
      "Bandra Homestay — Coastal Charm, Mumbai Style",
    ],
    hostName:"Ali Khan",
    hostSince:"Joined in 2018",
  },
  {
    title: [
      "Traditional Kashi Homestay.Varanasi",
      "Spacious Homestay Near Charminar.Hyderabad",
      "Cosy Homestay Near India Gate.Delhi",
      "Coastal Homestay Bandra.Mumbai",
    ],
    price: 4500,
    nights: 2,
    rating: 4.7,
    images: [
      "/assets/img4.jpg",
      "/assets/img41.avif",
      "/assets/img42.avif",
      "/assets/img43.avif",
    ],
    heading: [
      "Varanasi Central Studio — Compact & Cozy at Assi",
      "Hyderabad Urban Studio — Minimalist Living at Its Best",
      "Delhi Smart Studio — Modern Comfort Near Hauz Khas",
      "Mumbai City Studio — A Minimal Space with Maximum Style",
    ],
    hostName:"Hassan Ali",
    hostSince:"Joined in 2025",
  },
  {
    title: [
      "Compact Studio Near Assi Ghat.Varanasi",
      "Urban Studio Near Banjara Hills.Hyderabad",
      "Studio in Heart of South Delhi.Delhi",
      "Minimalist Studio Worli.Mumbai",
    ],
    price: 8750,
    nights: 4,
    rating: 4.9,
    images: [
      "/assets/img5.jpg",
      "/assets/img51.avif",
      "/assets/img52.avif",
      "/assets/img53.avif",
      "/assets/img54.avif",
    ],
    heading: [
      "Sarnath Nature Cottage — Calm Mornings in Varanasi",
      "Jubilee Hills Cottage — Green Views, Modern Comfort",
      "Delhi Boutique Cottage — Artistic, Peaceful, Beautiful",
      "Juhu Beach Cottage — Coastal Breeze & Cozy Interiors",
    ],
    hostName:"Sara Ahmed",
    hostSince:"Joined in 2024",
  },
  {
    title: [
      "Cottage Stay Near Sarnath.Varanasi",
      "Garden Cottage Jubilee Hills.Hyderabad",
      "Boutique Cottage Hauz Khas.Delhi",
      "Beachfront Cottage Juhu.Mumbai",
    ],
    price: 6200,
    nights: 3,
    rating: 4.85,
    images: [
      "/assets/img6.jpg",
      "/assets/img61.avif",
      "/assets/img62.avif",
      "/assets/img63.avif",
      "/assets/img64.avif",
    ],
    heading: [
      "Godowlia Apartment — Walk to the Famous Ghats",
      "GVK One Apartment — Premium Stay in Hyderabad",
      "Karol Bagh Apartment — Shop, Eat, Explore",
      "Andheri City Apartment — Perfect for Travellers",
    ],
    hostName:"Mina Patel",
    hostSince:"Joined in 2023",
  },
  {
    title: [
      "Central Apartment Godowlia.Varanasi",
      "Smart Apartment Near GVK One.Hyderabad",
      "Apartment at Karol Bagh.Delhi",
      "City Center Apartment Andheri.Mumbai",
    ],
    price: 6200,
    nights: 3,
    rating: 4.85,
    images: [
      "/assets/img7.jpg",
      "/assets/img71.avif",
      "/assets/img72.avif",
      "/assets/img73.avif",
      "/assets/img74.avif",
    ],
    heading: [
      "BHU Student Hostel — Budget Stay in Varanasi",
      "Gachibowli Backpackers Hostel — Smart & Social",
      "Paharganj Backpackers Stay — Heart of Delhi",
      "Colaba Travellers Hostel — Close to the Gateway of India",
    ],
    hostName:"Ravi Singh",
    hostSince:"Joined in 2019",
  },
  {
    title: [
      "Luxury Villa Near Kashi Vishwanath.Varanasi",
      "Luxury Villa with Pool.Hyderabad",
      "Royal Villa Near Diplomatic Encl.Delhiave",
      "Elite Villa Near Marine Drive.Mumbai",
    ],
    price: 6200,
    nights: 3,
    rating: 4.85,
    images: [
      "/assets/img8.jpg",
      "/assets/img81.avif",
      "/assets/img82.avif",
      "/assets/img83.avif",
      "/assets/img84.avif",
    ],
    heading: [
      "Kashi Villa with Pool — Luxury Meets Tradition",
      "Hyderabad Luxury Villa — Your Private Urban Paradise",
      "Delhi Royal Villa — Opulence in the Capital",
      "Marine Drive Elite Villa — Coastal Luxury at Its Best",
    ],
    hostName:"Hasan Sheikh",
    hostSince:"Joined in 2022",
  },
];

async function seedDB() {
  await Listing.deleteMany({});
  await Listing.insertMany(seedData);
  console.log("Database seeded!");
  process.exit();
}

seedDB();
