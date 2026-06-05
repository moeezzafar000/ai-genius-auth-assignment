const bcrypt = require('bcryptjs');

// Mock database. Passwords are hashed during startup using bcrypt.
const plainUsers = [
  { id: 'u1', email: 'admin@aigenius.com', password: 'Admin@123', role: 'Admin' },
  { id: 'u2', email: 'premium@aigenius.com', password: 'Premium@123', role: 'Premium_User' },
  { id: 'u3', email: 'free@aigenius.com', password: 'Free@123', role: 'Free_User' }
];

const users = plainUsers.map((user) => ({
  id: user.id,
  email: user.email,
  password: bcrypt.hashSync(user.password, 10),
  role: user.role
}));

async function findUserByEmail(email) {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

async function findUserById(id) {
  return users.find((user) => user.id === id);
}

module.exports = { users, findUserByEmail, findUserById };
