// server/seeders/seedUsers.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();
await connectDB();

const seedUsers = async () => {
  try {
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    console.log(
      collectionNames.includes('users')
        ? '⚠️ "users" collection exists.'
        : '🆕 Creating "users" collection...'
    );

    await User.deleteMany();

    // Pre-hash passwords (insertMany bypasses pre-save hook)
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

    await User.insertMany(users);
    console.log('🌱 Users seeded successfully!');
  } catch (err) {
    console.error(`🚨 Error seeding users: ${err.message}`);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

seedUsers();
