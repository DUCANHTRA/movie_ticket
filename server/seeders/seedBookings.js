// server/seeders/seedBookings.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';
import Showtime from '../models/Showtime.js';

dotenv.config();
await connectDB();

const seedBookings = async () => {
  try {
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    console.log(
      collectionNames.includes('bookings')
        ? '⚠️ "bookings" collection exists.'
        : '🆕 Creating "bookings" collection...'
    );

    await Booking.deleteMany();

    const user = await User.findOne({ isAdmin: false });
    const showtime = await Showtime.findOne();

    if (!user || !showtime) {
      throw new Error('User or Showtime not found. Seed users and showtimes first.');
    }

    const bookings = [
      {
        userId: user._id,
        showtimeId: showtime._id,
        seats: ['A1', 'A2'],
        totalPrice: 20.0,
        status: 'confirmed',
      },
    ];

    await Booking.insertMany(bookings);
    console.log('🌱 Bookings seeded successfully!');
  } catch (err) {
    console.error(`🚨 Error seeding bookings: ${err.message}`);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

seedBookings();
