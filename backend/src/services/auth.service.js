const { generateAccessToken, generateRefreshToken } = require('../utils/jwt');

// Simple in-memory token blacklist (use Redis in production)
const tokenBlacklist = new Set();

/**
 * Generate access and refresh tokens for a user
 * @param {Object} user - Mongoose User document
 * @returns {{ accessToken, refreshToken }}
 */
const generateTokens = (user) => {
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);
  return { accessToken, refreshToken };
};

/**
 * Add token to blacklist
 */
const blacklistToken = (token) => {
  tokenBlacklist.add(token);
};

/**
 * Check if token is blacklisted
 */
const isTokenBlacklisted = (token) => {
  return tokenBlacklist.has(token);
};

module.exports = { generateTokens, blacklistToken, isTokenBlacklisted };
