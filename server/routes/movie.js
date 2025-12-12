import express from 'express';
const router = express.Router();
import { getMovies, addMovie } from '../controllers/movieController.js';
import { protect, admin } from '../middleware/auth.js';

router.route('/').get(getMovies).post(protect, admin, addMovie);

export default router;