// server/seeders/seedAll.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';

import User from '../models/User.js';
import Movie from '../models/Movie.js';
import Showtime from '../models/Showtime.js';
import Booking from '../models/Booking.js';

dotenv.config();
await connectDB();

const seedAll = async () => {
  try {
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    // --- USERS ---
    console.log(
      collectionNames.includes('users')
        ? '⚠️ "users" collection exists.'
        : '🆕 Creating "users" collection...'
    );
    await User.deleteMany();

    const hashPassword = async (password) => await bcrypt.hash(password, 10);

    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: await hashPassword('admin123'),
        isAdmin: true,
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: await hashPassword('password123'),
        isAdmin: false,
      },
    ];

    const createdUsers = await User.insertMany(users);
    console.log('🌱 Users seeded successfully!');

    const regularUser = createdUsers.find(u => !u.isAdmin);

    // --- MOVIES ---
    console.log(
      collectionNames.includes('movies')
        ? '⚠️ "movies" collection exists.'
        : '🆕 Creating "movies" collection...'
    );
    await Movie.deleteMany();

    const movies = [
      {
        title: 'Inception',
        posterUrl: 'https://example.com/inception.jpg',
        duration: 148,
        rating: 'PG-13',
        description: 'A mind-bending thriller about dreams within dreams.',
      },
      {
        title: 'Interstellar',
        posterUrl: 'https://example.com/interstellar.jpg',
        duration: 169,
        rating: 'PG-13',
        description: 'A journey beyond the stars to save humanity.',
      },
    ];

    const createdMovies = await Movie.insertMany(movies);
    console.log('🌱 Movies seeded successfully!');

    const firstMovie = createdMovies[0];

    // --- SHOWTIMES ---
    console.log(
      collectionNames.includes('showtimes')
        ? '⚠️ "showtimes" collection exists.'
        : '🆕 Creating "showtimes" collection...'
    );
    await Showtime.deleteMany();

    const seatLayout = Array.from({ length: 5 }, () => Array.from({ length: 8 }, () => 0));

    const showtimes = [
      {
        movieId: firstMovie._id,
        theater: 'Cinema City',
        roomNumber: 1,
        startTime: new Date(Date.now() + 3600000), // 1 hour from now
        seatLayout,
      },
      {
        movieId: firstMovie._id,
        theater: 'Cinema City',
        roomNumber: 2,
        startTime: new Date(Date.now() + 7200000), // 2 hours from now
        seatLayout,
      },
    ];

    const createdShowtimes = await Showtime.insertMany(showtimes);
    console.log('🌱 Showtimes seeded successfully!');

    const firstShowtime = createdShowtimes[0];

    // --- BOOKINGS ---
    console.log(
      collectionNames.includes('bookings')
        ? '⚠️ "bookings" collection exists.'
        : '🆕 Creating "bookings" collection...'
    );
    await Booking.deleteMany();

    const bookings = [
      {
        userId: regularUser._id,
        showtimeId: firstShowtime._id,
        seats: ['A1', 'A2'],
        totalPrice: 20.0,
        status: 'confirmed',
      },
    ];

    await Booking.insertMany(bookings);
    console.log('🌱 Bookings seeded successfully!');

  } catch (err) {
    console.error(`🚨 Error seeding data: ${err.message}`);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

seedAll();
