import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({});

const passwordHash = await bcrypt.hash("seed123456", 10);
const seedUser = await User.create({
  name: "Kampüs Admin",
  email: "admin@kampus.edu.tr",
  passwordHash
});

const eventsWithOwner = seedEvents.map((event) => ({
  ...event,
  owner: seedUser._id
}));

const created = await Event.insertMany(eventsWithOwner);
console.log(`1 kullanıcı ve ${created.length} etkinlik eklendi`);
await mongoose.disconnect();