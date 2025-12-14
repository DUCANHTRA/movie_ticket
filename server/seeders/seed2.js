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
        title: 'Interstellar',
        posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
        duration: 169,
        rating: 'PG-13',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      },
      {
        title: 'The Dark Knight',
        posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
        duration: 152,
        rating: 'PG-13',
        description: 'Batman must accept one of the greatest psychological and physical tests to fight injustice.',
      },
      {
        title: 'The Shawshank Redemption',
        posterUrl: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
        duration: 142,
        rating: 'R',
        description: 'Two imprisoned men bond over years, finding solace and eventual redemption through acts of common decency.',
      },
      {
        title: 'Forrest Gump',
        posterUrl: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
        duration: 142,
        rating: 'PG-13',
        description: 'The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man.',
      },
      {
        title: 'The Matrix',
        posterUrl: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
        duration: 136,
        rating: 'R',
        description: 'A computer hacker learns from mysterious rebels about the true nature of his reality.',
      },
      {
        title: 'Gladiator',
        posterUrl: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
        duration: 155,
        rating: 'R',
        description: 'A former Roman General seeks vengeance against the corrupt emperor who murdered his family.',
      },
      {
        title: 'Titanic',
        posterUrl: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
        duration: 194,
        rating: 'PG-13',
        description: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious ill-fated R.M.S. Titanic.',
      },
      {
        title: 'The Godfather',
        posterUrl: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
        duration: 175,
        rating: 'R',
        description: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.',
      },
      {
        title: 'Avatar',
        posterUrl: 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
        duration: 162,
        rating: 'PG-13',
        description: 'A paraplegic Marine dispatched to Pandora on a unique mission becomes torn between orders and protecting the world.',
      },
      {
        title: 'The Avengers',
        posterUrl: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
        duration: 143,
        rating: 'PG-13',
        description: 'Earth\'s mightiest heroes must come together and learn to fight as a team to stop an alien invasion.',
      },
      {
        title: 'Jurassic Park',
        posterUrl: 'https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg',
        duration: 127,
        rating: 'PG-13',
        description: 'A pragmatic paleontologist touring an almost complete theme park is tasked with protecting visitors from rampaging cloned dinosaurs.',
      },
      {
        title: 'The Lion King',
        posterUrl: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg',
        duration: 88,
        rating: 'G',
        description: 'Lion prince Simba flees his kingdom only to learn the true meaning of responsibility and bravery.',
      },
      {
        title: 'Star Wars: A New Hope',
        posterUrl: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg',
        duration: 121,
        rating: 'PG',
        description: 'Luke Skywalker joins forces with rebels to save Princess Leia from the evil Empire.',
      },
      {
        title: 'The Lord of the Rings: The Fellowship',
        posterUrl: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
        duration: 178,
        rating: 'PG-13',
        description: 'A meek Hobbit and companions set out on a journey to destroy a powerful ring and save Middle-earth.',
      },
      {
        title: 'Fight Club',
        posterUrl: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
        duration: 139,
        rating: 'R',
        description: 'An insomniac office worker forms an underground fight club that evolves into something more.',
      },
      {
        title: 'The Silence of the Lambs',
        posterUrl: 'https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg',
        duration: 118,
        rating: 'R',
        description: 'A young FBI cadet must receive help from an imprisoned cannibal killer to catch another serial killer.',
      },
      {
        title: 'Saving Private Ryan',
        posterUrl: 'https://image.tmdb.org/t/p/w500/uqx37ABx1T6XzW8JojAMEyDeqnV.jpg',
        duration: 169,
        rating: 'R',
        description: 'Following D-Day, a group of soldiers go behind enemy lines to retrieve a paratrooper whose brothers have been killed.',
      },
      {
        title: 'Schindler\'s List',
        posterUrl: 'https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg',
        duration: 195,
        rating: 'R',
        description: 'In German-occupied Poland, industrialist Oskar Schindler becomes concerned for his Jewish workforce.',
      },
      {
        title: 'The Departed',
        posterUrl: 'https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg',
        duration: 151,
        rating: 'R',
        description: 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang.',
      },
      {
        title: 'The Prestige',
        posterUrl: 'https://image.tmdb.org/t/p/w500/tRNlZbgNCNOpLpbPEz5L8G8A0JN.jpg',
        duration: 130,
        rating: 'PG-13',
        description: 'Two magicians engage in a competitive rivalry that turns into an obsession with tragic consequences.',
      },
      {
        title: 'Parasite',
        posterUrl: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
        duration: 132,
        rating: 'R',
        description: 'A poor family schemes to become employed by a wealthy family by infiltrating their household.',
      },
    ];

    const createdMovies = await Movie.insertMany(movies);
    console.log('🌱 Movies seeded successfully!');

    // --- SHOWTIMES ---
    console.log(
      collectionNames.includes('showtimes')
        ? '⚠️ "showtimes" collection exists.'
        : '🆕 Creating "showtimes" collection...'
    );
    await Showtime.deleteMany();

    const seatLayout = Array.from({ length: 5 }, () => Array.from({ length: 8 }, () => 0));

    const showtimes = [];
    const theaters = ['Cinema City', 'Grand Theater', 'Starlight Cinema', 'Royal Movies'];
    
    // Create 2 showtimes for each movie
    createdMovies.forEach((movie, index) => {
      const baseTime = Date.now() + (index * 3600000); // Stagger times by hour
      
      showtimes.push(
        {
          movieId: movie._id,
          theater: theaters[index % theaters.length],
          roomNumber: (index % 5) + 1,
          startTime: new Date(baseTime + 3600000), // First showtime
          seatLayout: JSON.parse(JSON.stringify(seatLayout)), // Deep copy
        },
        {
          movieId: movie._id,
          theater: theaters[(index + 1) % theaters.length],
          roomNumber: ((index + 1) % 5) + 1,
          startTime: new Date(baseTime + 14400000), // Second showtime (4 hours later)
          seatLayout: JSON.parse(JSON.stringify(seatLayout)), // Deep copy
        }
      );
    });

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