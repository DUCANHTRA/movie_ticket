import express from 'express';
const router = express.Router();
import { protect, admin } from '../middleware/auth.js';
import {
  addMovie,
  updateMovie,
  deleteMovie,
  addShowtime,
  updateShowtime,
  deleteShowtime,
  getAdminBookings,
  getAdminMovies,
  getAdminShowtimes
} from '../controllers/adminController.js';

// Movie routes
router.route('/movies')
  .get(protect, admin, getAdminMovies)
  .post(protect, admin, addMovie);
router.route('/movies/:id')
  .put(protect, admin, updateMovie)
  .delete(protect, admin, deleteMovie);

// Showtime routes
router.route('/showtimes')
  .get(protect, admin, getAdminShowtimes)
  .post(protect, admin, addShowtime);
router.route('/showtimes/:id')
  .put(protect, admin, updateShowtime)
  .delete(protect, admin, deleteShowtime);

// Booking routes
router.route('/bookings')
  .get(protect, admin, getAdminBookings);

export default router;
