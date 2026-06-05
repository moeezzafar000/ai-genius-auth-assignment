const jwt = require('jsonwebtoken');

function createPayload(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role
  };
}

function generateAccessToken(user) {
  return jwt.sign(
    createPayload(user),
    process.env.JWT_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m' }
  );
}

function generateRefreshToken(user) {
  return jwt.sign(
    createPayload(user),
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' }
  );
}

function refreshCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === 'true',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000
  };
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  refreshCookieOptions
};
