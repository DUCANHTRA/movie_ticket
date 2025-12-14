import Movie from '../models/Movie.js';
import connectDB from '../config/db.js';

// @desc    Fetch all movies
// @route   GET /api/movies
// @access  Public
const getMovies = async (req, res) => {
  try {
    await connectDB();
    const movies = await Movie.find({});
    res.json(movies);
  } catch (error) {
    console.error('Get movies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Fetch single movie
// @route   GET /api/movies/:id
// @access  Public
const getMovieById = async (req, res) => {
  try {
    await connectDB();
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      return res.json(movie);
    }

    return res.status(404).json({ message: 'Movie not found' });
  } catch (error) {
    console.error('Get movie by ID error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add a new movie
// @route   POST /api/movies
// @access  Private/Admin
const addMovie = async (req, res) => {
  try {
    await connectDB();
    const { title, posterUrl, duration, rating, description } = req.body;

    const movieExists = await Movie.findOne({ title });

    if (movieExists) {
      return res
        .status(400)
        .json({ message: 'Movie with this title already exists' });
    }

    const movie = await Movie.create({
      title,
      posterUrl,
      duration,
      rating,
      description,
    });

    if (movie) {
      return res.status(201).json(movie);
    }

    return res.status(400).json({ message: 'Invalid movie data' });
  } catch (error) {
    console.error('Add movie error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { getMovies, getMovieById, addMovie };
