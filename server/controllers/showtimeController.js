import Showtime from '../models/Showtime.js';
import connectDB from '../config/db.js';

// @desc    Fetch showtimes for a movie
// @route   GET /api/showtimes/:movieId
// @access  Public
const getShowtimesByMovieId = async (req, res) => {
  try {
    connectDB();
    const showtimes = await Showtime.find({
      movieId: req.params.movieId,
    }).populate('movieId', 'title posterUrl');

    res.json(showtimes);
  } catch (error) {
    console.error('Get showtimes by movie error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add a new showtime
// @route   POST /api/showtimes
// @access  Private/Admin
const addShowtime = async (req, res) => {
  try {
    await connectDB();
    const { movieId, theater, roomNumber, startTime, seatLayout } = req.body;

    const showtime = await Showtime.create({
      movieId,
      theater,
      roomNumber,
      startTime,
      seatLayout,
    });

    if (showtime) {
      return res.status(201).json(showtime);
    }

    return res.status(400).json({ message: 'Invalid showtime data' });
  } catch (error) {
    console.error('Add showtime error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get a single showtime by ID
// @route   GET /api/showtimes/single/:id
// @access  Public
const getShowtimeById = async (req, res) => {
  try {
    await connectDB();
    const showtime = await Showtime.findById(req.params.id).populate(
      'movieId',
      'title posterUrl'
    );

    if (showtime) {
      return res.json(showtime);
    }

    return res.status(404).json({ message: 'Showtime not found' });
  } catch (error) {
    console.error('Get showtime by ID error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { getShowtimesByMovieId, addShowtime, getShowtimeById };
