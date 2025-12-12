import mongoose from 'mongoose';

const bookingSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    showtimeId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Showtime',
    },
    seats: {
      type: [String], // e.g., ["A1", "A2"]
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    status: {
      type: String,
      required: true,
      default: 'confirmed', // or 'pending', 'cancelled'
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;