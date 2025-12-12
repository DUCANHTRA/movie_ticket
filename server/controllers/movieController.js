import asyncHandler from '../utils/asyncHandler.js';
import Movie from '../models/Movie.js';

// @desc    Fetch all movies
// @route   GET /api/movies
// @access  Public
const getMovies = asyncHandler(async (req, res) => {
  const movies = await Movie.find({});
  res.json(movies);
});

// @desc    Add a new movie
// @route   POST /api/movies
// @access  Private/Admin
const addMovie = asyncHandler(async (req, res) => {
  const { title, posterUrl, duration, rating, description } = req.body;

  const movieExists = await Movie.findOne({ title });

  if (movieExists) {
    res.status(400);
    throw new Error('Movie with this title already exists');
  }

  const movie = await Movie.create({
    title,
    posterUrl,
    duration,
    rating,
    description,
  });

  if (movie) {
    res.status(201).json(movie);
  } else {
    res.status(400);
    throw new Error('Invalid movie data');
  }
});

export { getMovies, addMovie };