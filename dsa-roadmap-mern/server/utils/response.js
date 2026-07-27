const formatResponse = (success, message, data = null, errors = [], requestId = null) => {
  const payload = {
    success: !!success,
    message: message || (success ? 'Operation successful' : 'Operation failed'),
    data: data !== undefined ? data : null,
    errors: Array.isArray(errors) ? errors : [errors],
    timestamp: new Date().toISOString()
  };
  if (requestId) payload.requestId = requestId;
  return payload;
};

const sendSuccess = (res, statusCode = 200, message = 'Success', data = null) => {
  const reqId = res.req ? res.req.id : null;
  return res.status(statusCode).json(formatResponse(true, message, data, [], reqId));
};

const sendError = (res, statusCode = 500, message = 'Error', errors = []) => {
  const reqId = res.req ? res.req.id : null;
  return res.status(statusCode).json(formatResponse(false, message, null, errors, reqId));
};

module.exports = {
  formatResponse,
  sendSuccess,
  sendError
};
