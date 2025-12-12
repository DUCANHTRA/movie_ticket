import asyncHandler from '../utils/asyncHandler.js';
import Showtime from '../models/Showtime.js';

// @desc    Fetch showtimes for a movie
// @route   GET /api/showtimes/:movieId
// @access  Public
const getShowtimesByMovieId = asyncHandler(async (req, res) => {
  const showtimes = await Showtime.find({ movieId: req.params.movieId }).populate('movieId', 'title posterUrl');
  res.json(showtimes);
});

// @desc    Add a new showtime
// @route   POST /api/showtimes
// @access  Private/Admin
const addShowtime = asyncHandler(async (req, res) => {
  const { movieId, theater, roomNumber, startTime, seatLayout } = req.body;

  const showtime = await Showtime.create({
    movieId,
    theater,
    roomNumber,
    startTime,
    seatLayout,
  });

  if (showtime) {
    res.status(201).json(showtime);
  } else {
    res.status(400);
    throw new Error('Invalid showtime data');
  }
});

// @desc    Get a single showtime by ID
// @route   GET /api/showtimes/single/:id
// @access  Public
const getShowtimeById = asyncHandler(async (req, res) => {
  const showtime = await Showtime.findById(req.params.id).populate('movieId', 'title posterUrl');

  if (showtime) {
    res.json(showtime);
  } else {
    res.status(404);
    throw new Error('Showtime not found');
  }
});

export { getShowtimesByMovieId, addShowtime, getShowtimeById };