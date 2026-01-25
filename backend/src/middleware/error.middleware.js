const { logger } = require("../utils/logger");

module.exports = function errorMiddleware(err, req, res, _next) {
  const status = err.status || 500;
  const code = err.code || "INTERNAL_ERROR";

  logger.error(
    { err: { message: err.message, code, status, details: err.details }, requestId: req.requestId },
    "request_error"
  );

  res.status(status).json({
    error: {
      code,
      message: status === 500 ? "Unexpected error" : err.message,
      details: err.details,
      requestId: req.requestId
    }
  });
};
