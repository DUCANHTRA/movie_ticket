import asyncHandler from '../utils/asyncHandler.js';
import Booking from '../models/Booking.js';
import Showtime from '../models/Showtime.js';

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { showtimeId, seats, totalPrice } = req.body;

  const showtime = await Showtime.findById(showtimeId);

  if (!showtime) {
    res.status(404);
    throw new Error('Showtime not found');
  }

  // Check if seats are available
  const seatLayout = showtime.seatLayout;
  const bookedSeats = [];
  const unavailableSeats = [];

  for (const seat of seats) {
    const [rowChar, colStr] = seat.split('');
    const row = rowChar.charCodeAt(0) - 'A'.charCodeAt(0);
    const col = parseInt(colStr) - 1;

    if (row < 0 || row >= seatLayout.length || col < 0 || col >= seatLayout[row].length) {
      unavailableSeats.push(seat);
    } else if (seatLayout[row][col] === 1) {
      unavailableSeats.push(seat);
    } else {
      bookedSeats.push({ row, col, seatName: seat });
    }
  }

  if (unavailableSeats.length > 0) {
    res.status(400);
    throw new Error(`The following seats are unavailable: ${unavailableSeats.join(', ')}`);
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
    seats: seats,
    totalPrice,
    status: 'confirmed',
  });

  const createdBooking = await booking.save();
  res.status(201).json(createdBooking);
});

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
const getUserBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ userId: req.user._id }).populate({
    path: 'showtimeId',
    select: 'startTime theater roomNumber movieId seatLayout',
    populate: {
      path: 'movieId',
      select: 'title posterUrl',
    },
  });

  res.json(bookings);
});

export { createBooking, getUserBookings };