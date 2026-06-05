// Mock refresh-token whitelist. In production, store hashed refresh tokens in MongoDB/PostgreSQL/Redis.
const refreshTokenWhitelist = new Set();

function saveRefreshToken(token) {
  refreshTokenWhitelist.add(token);
}

function hasRefreshToken(token) {
  return refreshTokenWhitelist.has(token);
}

function removeRefreshToken(token) {
  refreshTokenWhitelist.delete(token);
}

module.exports = {
  saveRefreshToken,
  hasRefreshToken,
  removeRefreshToken
};
