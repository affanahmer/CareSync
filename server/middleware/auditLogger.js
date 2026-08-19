import AuditLog from '../models/AuditLog.js';

export const auditLogger = async (req, res, next) => {
  // We only want to log mutations (POST, PUT, DELETE)
  if (['POST', 'PUT', 'DELETE'].includes(req.method)) {
    // Wait for the request to finish to log it
    res.on('finish', async () => {
      try {
        await AuditLog.create({
          action: `${req.method} ${req.originalUrl}`,
          user: req.user ? req.user._id : null,
          details: `Status: ${res.statusCode}`,
          ipAddress: req.ip || req.connection.remoteAddress,
          endpoint: req.originalUrl
        });
      } catch (error) {
        console.error('Audit log failed:', error);
      }
    });
  }
  next();
};
