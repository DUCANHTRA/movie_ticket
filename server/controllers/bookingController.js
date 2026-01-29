import Booking from '../models/Booking.js';
import Showtime from '../models/Showtime.js';
import connectDB from '../config/db.js';

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    await connectDB();
    const { showtimeId, seats, totalPrice } = req.body;

    const showtime = await Showtime.findById(showtimeId);

    if (!showtime) {
      return res.status(404).json({ message: 'Showtime not found' });
    }

    // Check if seats are available
    const seatLayout = showtime.seatLayout;
    const bookedSeats = [];
    const unavailableSeats = [];

    for (const seat of seats) {
      const [rowChar, colStr] = seat.split('');
      const row = rowChar.charCodeAt(0) - 'A'.charCodeAt(0);
      const col = parseInt(colStr) - 1;

      if (
        row < 0 ||
        row >= seatLayout.length ||
        col < 0 ||
        col >= seatLayout[row].length
      ) {
        unavailableSeats.push(seat);
      } else if (seatLayout[row][col] === 1) {
        unavailableSeats.push(seat);
      } else {
        bookedSeats.push({ row, col, seatName: seat });
      }
    }

    if (unavailableSeats.length > 0) {
      return res.status(400).json({
        message: `The following seats are unavailable: ${unavailableSeats.join(', ')}`,
      });
    }

    // Mark seats as booked in the showtime
    for (const { row, col } of bookedSeats) {
      seatLayout[row][col] = 1;
    }

    showtime.seatLayout = seatLayout;
    await showtime.save();

    const booking = new Booking({
      userId: req.user._id,
      showtimeId,
      seats,
      totalPrice,
      status: 'confirmed',
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
const getUserBookings = async (req, res) => {
  try {
    await connectDB();
    const bookings = await Booking.find({ userId: req.user._id })
    .populate({
      path: 'showtimeId',
      select: 'startTime theater roomNumber movieId seatLayout',
      populate: {
        path: 'movieId',
        select: 'title posterUrl',
      },
    });

    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { createBooking, getUserBookings };
