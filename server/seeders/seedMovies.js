// server/seeders/seedMovies.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Movie from '../models/Movie.js';

dotenv.config();
await connectDB();

const seedMovies = async () => {
  try {
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    console.log(
      collectionNames.includes('movies')
        ? '⚠️ "movies" collection exists.'
        : '🆕 Creating "movies" collection...'
    );

    await Movie.deleteMany();

    const movies = [
      {
        title: 'Inception',
        posterUrl: 'https://www.impawards.com/2010/posters/inception_xlg.jpg',
        duration: 148,
        rating: 'PG-13',
        description: 'A mind-bending thriller about dreams within dreams.',
      },
      {
        title: 'Interstellar',
        posterUrl:
          'https://www.impawards.com/2014/posters/interstellar_ver9_xlg.jpg',
        duration: 169,
        rating: 'PG-13',
        description: 'A journey beyond the stars to save humanity.',
      },
    ];

    await Movie.insertMany(movies);
    console.log('🌱 Movies seeded successfully!');
  } catch (err) {
    console.error(`🚨 Error seeding movies: ${err.message}`);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

seedMovies();
