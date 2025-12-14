import Movie from '../models/Movie.js';
import Showtime from '../models/Showtime.js';
import Booking from '../models/Booking.js';
import connectDB from '../config/db.js';

// @desc    Add a new movie (Admin)
// @route   POST /api/admin/movies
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
    console.error('Add movie error (Admin):', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a movie (Admin)
// @route   PUT /api/admin/movies/:id
// @access  Private/Admin
const updateMovie = async (req, res) => {
  try {
    await connectDB();
    const { title, posterUrl, duration, rating, description } = req.body;

    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    movie.title = title || movie.title;
    movie.posterUrl = posterUrl || movie.posterUrl;
    movie.duration = duration || movie.duration;
    movie.rating = rating || movie.rating;
    movie.description = description || movie.description;

    const updatedMovie = await movie.save();
    res.json(updatedMovie);
  } catch (error) {
    console.error('Update movie error (Admin):', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a movie (Admin)
// @route   DELETE /api/admin/movies/:id
// @access  Private/Admin
const deleteMovie = async (req, res) => {
  try {
    await connectDB();
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    await Movie.deleteOne({ _id: req.params.id });
    res.json({ message: 'Movie removed' });
  } catch (error) {
    console.error('Delete movie error (Admin):', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add a new showtime (Admin)
// @route   POST /api/admin/showtimes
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
    console.error('Add showtime error (Admin):', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a showtime (Admin)
// @route   PUT /api/admin/showtimes/:id
// @access  Private/Admin
const updateShowtime = async (req, res) => {
  try {
    await connectDB();
    const { movieId, theater, roomNumber, startTime, seatLayout } = req.body;

    const showtime = await Showtime.findById(req.params.id);

    if (!showtime) {
      return res.status(404).json({ message: 'Showtime not found' });
    }

    showtime.movieId = movieId || showtime.movieId;
    showtime.theater = theater || showtime.theater;
    showtime.roomNumber = roomNumber || showtime.roomNumber;
    showtime.startTime = startTime || showtime.startTime;
    showtime.seatLayout = seatLayout || showtime.seatLayout;

    const updatedShowtime = await showtime.save();
    res.json(updatedShowtime);
  } catch (error) {
    console.error('Update showtime error (Admin):', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a showtime (Admin)
// @route   DELETE /api/admin/showtimes/:id
// @access  Private/Admin
const deleteShowtime = async (req, res) => {
  try {
    await connectDB();
    const showtime = await Showtime.findById(req.params.id);

    if (!showtime) {
      return res.status(404).json({ message: 'Showtime not found' });
    }

    await Showtime.deleteOne({ _id: req.params.id });
    res.json({ message: 'Showtime removed' });
  } catch (error) {
    console.error('Delete showtime error (Admin):', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/admin/bookings
// @access  Private/Admin
const getAdminBookings = async (req, res) => {
  try {
    await connectDB();
    const bookings = await Booking.find({})
      .populate({
        path: 'userId',
        select: 'name email',
      })
      .populate({
        path: 'showtimeId',
        select: 'startTime theater roomNumber',
        populate: {
          path: 'movieId',
          select: 'title',
        },
      });

    res.json(bookings);
  } catch (error) {
    console.error('Get all bookings error (Admin):', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Fetch all movies (Admin)
// @route   GET /api/admin/movies
// @access  Private/Admin
const getAdminMovies = async (req, res) => {
    try {
      await connectDB();
      const movies = await Movie.find({});
      res.json(movies);
    } catch (error) {
      console.error('Get admin movies error:', error);
      res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Fetch all showtimes (Admin)
// @route   GET /api/admin/showtimes
// @access  Private/Admin
const getAdminShowtimes = async (req, res) => {
    try {
      await connectDB();
      const showtimes = await Showtime.find({}).populate('movieId', 'title');
      res.json(showtimes);
    } catch (error) {
      console.error('Get admin showtimes error:', error);
      res.status(500).json({ message: 'Server error' });
    }
};


export {
  addMovie,
  updateMovie,
  deleteMovie,
  addShowtime,
  updateShowtime,
  deleteShowtime,
  getAdminBookings,
  getAdminMovies,
  getAdminShowtimes
};
