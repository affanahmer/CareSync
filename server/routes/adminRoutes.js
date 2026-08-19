import express from 'express';
import { createStaff, getStaff, updateStaff, softDeleteStaff } from '../controllers/adminController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(restrictTo('superadmin'));

router.route('/staff')
  .post(createStaff)
  .get(getStaff);

router.route('/staff/:id')
  .patch(updateStaff)
  .delete(softDeleteStaff);

export default router;
