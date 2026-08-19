import AuditLog from '../models/AuditLog.js';

export const getAuditLogs = async (req, res, next) => {
  try {
    const logs = await AuditLog.find({})
      .populate('user', 'name role email')
      .sort({ createdAt: -1 })
      .limit(500); // Limit to recent 500 for performance
    res.json(logs);
  } catch (error) {
    next(error);
  }
};
