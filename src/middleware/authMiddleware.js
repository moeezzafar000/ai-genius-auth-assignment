const jwt = require('jsonwebtoken');
const { AppError } = require('./errorMiddleware');

function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('Access denied. Bearer token is required.', 401));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Access token expired. Please refresh token.', 401));
    }
    return next(new AppError('Invalid or malformed access token.', 401));
  }
}

function restrictTo(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required before authorization.', 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError('Forbidden. Your role is not allowed to access this resource.', 403));
    }

    next();
  };
}

module.exports = { protect, restrictTo };
