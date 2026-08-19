import express from 'express';
import { getDashboardStats } from '../controllers/analyticsController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getDashboardStats); // Allowing any authenticated user to view some stats, in real app, might restrict to admin

export default router;
