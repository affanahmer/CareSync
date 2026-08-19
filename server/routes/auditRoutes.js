import express from 'express';
import { getAuditLogs } from '../controllers/auditController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(restrictTo('superadmin')); // Only superadmins can view audit logs

router.route('/')
  .get(getAuditLogs);

export default router;
