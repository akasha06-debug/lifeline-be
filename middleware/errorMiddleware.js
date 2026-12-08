const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not found - ${req.originalUrl}`));
};
const errorHandler = (err, req, res, next) => {
  const status = err.name === 'ValidationError' || err.name === 'CastError'
    ? 400
    : err.code === 11000
      ? 409
      : err.status || err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  res.status(status).json({
    message: status >= 500 && process.env.NODE_ENV !== 'development' ? 'An unexpected server error occurred.' : err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
module.exports = { notFound, errorHandler };
