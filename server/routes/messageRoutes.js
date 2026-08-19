import express from 'express';
import { getConversation, getContacts } from '../controllers/messageController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/contacts', getContacts);
router.get('/:userId', getConversation);

export default router;
