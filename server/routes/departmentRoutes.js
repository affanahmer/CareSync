import express from 'express';
import {
  createDepartment,
  getDepartments,
  getStaff
} from '../controllers/departmentController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(restrictTo('admin', 'superadmin'), createDepartment)
  .get(getDepartments);

router.route('/staff')
  .get(restrictTo('admin', 'superadmin'), getStaff);

export default router;
