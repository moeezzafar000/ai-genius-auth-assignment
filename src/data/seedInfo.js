const { users } = require('./users');

console.log('Mock database users with hashed passwords:');
console.table(users.map((u) => ({ id: u.id, email: u.email, role: u.role, hashedPassword: u.password })));
