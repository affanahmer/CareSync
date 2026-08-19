import Notification from '../models/Notification.js';
import sendEmail from './email.js';
import User from '../models/User.js';

export const sendNotification = async ({ userId, type, message, link, sendEmailAlert = false }) => {
  try {
    // 1. Create In-App Notification
    await Notification.create({
      user: userId,
      type,
      message,
      link
    });

    // 2. Send Email if requested
    if (sendEmailAlert) {
      const user = await User.findById(userId);
      if (user && user.email) {
        await sendEmail({
          email: user.email,
          subject: `CareSync Alert: ${type.toUpperCase()}`,
          message: `${message}\n\nCheck your dashboard for details.`
        });
      }
    }
  } catch (error) {
    console.error('Notification dispatch failed:', error.message);
  }
};
