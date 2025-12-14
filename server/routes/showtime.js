import express from 'express';
const router = express.Router();
import {
  getShowtimesByMovieId,
  getShowtimeById,
} from '../controllers/showtimeController.js';

router.route('/movie/:movieId').get(getShowtimesByMovieId);
router.route('/single/:id').get(getShowtimeById);

export default router;