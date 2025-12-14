import express from 'express';
const router = express.Router();
import {
  getMovies,
  getMovieById,
  addMovie,
} from '../controllers/movieController.js';
import { protect, admin } from '../middleware/auth.js';

router.route('/').get(getMovies).post(protect, admin, addMovie);
router.route('/:id').get(getMovieById);

export default router;