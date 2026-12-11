const users = [];
const pendingEmails = new Set();
let nextId = 1;

function findByEmail(email) {
  return users.find(u => u.email === email);
}

// Synchronously claims an email so a second request can't pass the
// duplicate check while the first is still awaiting bcrypt.hash().
function reserveEmail(email) {
  if (findByEmail(email) || pendingEmails.has(email)) {
    return false;
  }
  pendingEmails.add(email);
  return true;
}

function releaseEmail(email) {
  pendingEmails.delete(email);
}

function createUser({ email, passwordHash }) {
  const user = { id: nextId++, email, passwordHash, role: "user" };
  users.push(user);
  return user;
}

module.exports = { findByEmail, reserveEmail, releaseEmail, createUser };
