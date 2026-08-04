const mongoose = require("mongoose");
const Listing = require("../models/listing.js");

mongoose.connect("mongodb://127.0.0.1:27017/wanderlust")
  .then(() => console.log(" MongoDB connected"))
  .catch(err => console.log(err));

const categories = [
  "trending", "rooms", "iconic", "mountains",
  "castles", "pools", "camping", "farms",
  "arctic", "domes", "boats"
];

function assignCategory(title) {
  const lower = title.toLowerCase();
  if (lower.includes("mountain") || lower.includes("cabin")) return "mountains";
  if (lower.includes("beach") || lower.includes("bungalow")) return "pools";
  if (lower.includes("castle")) return "castles";
  if (lower.includes("farm")) return "farms";
  if (lower.includes("treehouse") || lower.includes("camp")) return "camping";
  if (lower.includes("villa") || lower.includes("loft")) return "iconic";
  if (lower.includes("penthouse") || lower.includes("apartment")) return "rooms";
  if (lower.includes("island") || lower.includes("oasis")) return "trending";
  return categories[Math.floor(Math.random() * categories.length)];
}

async function addCategories() {
  const listings = await Listing.find({});
  for (let listing of listings) {
    listing.category = assignCategory(listing.title);
    await listing.save();
    console.log(`Updated ${listing.title} → ${listing.category}`);
  }
  mongoose.connection.close();
}

addCategories();
