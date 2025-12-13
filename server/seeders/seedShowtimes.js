// server/seeders/seedShowtimes.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Showtime from '../models/Showtime.js';
import Movie from '../models/Movie.js';

dotenv.config();
await connectDB();

const seedShowtimes = async () => {
  try {
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    console.log(
      collectionNames.includes('showtimes')
        ? '⚠️ "showtimes" collection exists.'
        : '🆕 Creating "showtimes" collection...'
    );

    await Showtime.deleteMany();

    const movie = await Movie.findOne();
    if (!movie) {
      throw new Error('No movies found. Seed movies first.');
    }

    const seatLayout = Array.from({ length: 5 }, () =>
      Array.from({ length: 8 }, () => 0)
    );

    const showtimes = [
      {
        movieId: movie._id,
        theater: 'Cinema City',
        roomNumber: 1,
        startTime: new Date(Date.now() + 3600000),
        seatLayout,
      },
      {
        movieId: movie._id,
        theater: 'Cinema City',
        roomNumber: 2,
        startTime: new Date(Date.now() + 7200000),
        seatLayout,
      },
    ];

    await Showtime.insertMany(showtimes);
    console.log('🌱 Showtimes seeded successfully!');
  } catch (err) {
    console.error(`🚨 Error seeding showtimes: ${err.message}`);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

seedShowtimes();
