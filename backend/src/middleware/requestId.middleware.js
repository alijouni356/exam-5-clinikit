const { nanoid } = require("nanoid");

module.exports = function requestId(req, res, next) {
  const id = req.headers["x-request-id"] || nanoid(12);
  req.requestId = id;
  res.setHeader("x-request-id", id);
  next();
};
