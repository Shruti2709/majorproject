/**
 * One-time helper: assigns every listing to a chosen user (by username),
 * so you can test Edit/Delete as the owner.
 *
 * Usage:
 *   node scripts/claimListings.js <your-username>
 *
 * Example:
 *   node scripts/claimListings.js shruti
 */
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";
const username = process.argv[2];

if (!username) {
  console.error("Please provide a username: node scripts/claimListings.js <your-username>");
  process.exit(1);
}

async function main() {
  await mongoose.connect(MONGO_URL);

  const user = await User.findOne({ username });
  if (!user) {
    console.error(`No user found with username "${username}". Sign up first, then re-run this.`);
    await mongoose.connection.close();
    process.exit(1);
  }

  const result = await Listing.updateMany({}, { $set: { owner: user._id } });
  console.log(`Assigned ${result.modifiedCount} listing(s) to "${username}" (id: ${user._id}).`);

  await mongoose.connection.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
