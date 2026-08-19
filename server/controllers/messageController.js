import Message from '../models/Message.js';
import User from '../models/User.js';

export const getConversation = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    const messages = await Message.find({
      $or: [
        { sender: currentUserId, receiver: userId },
        { sender: userId, receiver: currentUserId }
      ]
    }).sort({ createdAt: 1 });

    // Mark messages as read
    await Message.updateMany(
      { sender: userId, receiver: currentUserId, isRead: false },
      { $set: { isRead: true } }
    );

    res.json(messages);
  } catch (error) {
    next(error);
  }
};

export const getContacts = async (req, res, next) => {
  try {
    // Return all staff members as potential contacts
    const contacts = await User.find({ _id: { $ne: req.user._id }, role: { $ne: 'patient' } })
      .select('name role email');
    res.json(contacts);
  } catch (error) {
    next(error);
  }
};
