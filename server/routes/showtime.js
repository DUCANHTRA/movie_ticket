import express from 'express';
const router = express.Router();
import {
  getShowtimesByMovieId,
  addShowtime,
  getShowtimeById,
} from '../controllers/showtimeController.js';
import { protect, admin } from '../middleware/auth.js';

router.route('/').post(protect, admin, addShowtime);
router.route('/movie/:movieId').get(getShowtimesByMovieId);
router.route('/single/:id').get(getShowtimeById);

export default router;