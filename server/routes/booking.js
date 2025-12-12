import express from 'express';
const router = express.Router();
import { createBooking, getUserBookings } from '../controllers/bookingController.js';
import { protect } from '../middleware/auth.js';

router.route('/').post(protect, createBooking).get(protect, getUserBookings);

export default router;