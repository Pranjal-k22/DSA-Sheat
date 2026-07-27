const crypto = require('crypto');

const requestId = (req, res, next) => {
  const id = req.headers['x-request-id'] || (crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex'));
  req.id = id;
  res.setHeader('X-Request-ID', id);
  next();
};

module.exports = requestId;
