module.exports = (schema) => (req, _res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const err = new Error("Validation failed");
    err.status = 400;
    err.code = "VALIDATION_ERROR";
    err.details = parsed.error.flatten();
    return next(err);
  }
  req.body = parsed.data;
  next();
};
