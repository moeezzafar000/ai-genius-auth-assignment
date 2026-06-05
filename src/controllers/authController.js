const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findUserByEmail, findUserById } = require('../data/users');
const { saveRefreshToken, hasRefreshToken, removeRefreshToken } = require('../data/tokenStore');
const { generateAccessToken, generateRefreshToken, refreshCookieOptions } = require('../utils/tokenUtils');
const { AppError } = require('../middleware/errorMiddleware');

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError('Email and password are required.', 400);
    }

    const user = await findUserByEmail(email);
    if (!user) {
      throw new AppError('Invalid email or password.', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password.', 401);
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    saveRefreshToken(refreshToken);

    res.cookie('refreshToken', refreshToken, refreshCookieOptions());

    res.status(200).json({
      success: true,
      message: 'Login successful',
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
}

async function refresh(req, res, next) {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      throw new AppError('Refresh token cookie is missing.', 401);
    }

    if (!hasRefreshToken(refreshToken)) {
      throw new AppError('Refresh token is not whitelisted or has been revoked.', 403);
    }

    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch (error) {
      removeRefreshToken(refreshToken);
      throw new AppError('Invalid or expired refresh token.', 401);
    }

    const user = await findUserById(decoded.id);
    if (!user) {
      throw new AppError('User no longer exists.', 401);
    }

    const newAccessToken = generateAccessToken(user);

    res.status(200).json({
      success: true,
      message: 'New access token issued',
      accessToken: newAccessToken
    });
  } catch (error) {
    next(error);
  }
}

function logout(req, res, next) {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      removeRefreshToken(refreshToken);
    }

    res.clearCookie('refreshToken', refreshCookieOptions());
    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { login, refresh, logout };
