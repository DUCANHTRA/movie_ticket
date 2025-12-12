import mongoose from 'mongoose';

const showtimeSchema = mongoose.Schema(
  {
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Movie',
    },
    theater: {
      type: String,
      required: true,
    },
    roomNumber: {
      type: Number,
      required: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    seatLayout: {
      type: [[Number]], // 0=available, 1=booked (or selected temporarily by another user)
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Showtime = mongoose.model('Showtime', showtimeSchema);

export default Showtime;