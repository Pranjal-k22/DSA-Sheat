const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const userId = req.user ? (req.user.id || req.user._id) : 'anonymous';
    const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    console.log(
      `[${new Date().toISOString()}] [${req.id || 'N/A'}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms - User: ${userId} - IP: ${ip}`
    );
  });

  next();
};

module.exports = requestLogger;
