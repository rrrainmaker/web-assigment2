let profiles = [];
let nextId = 1;

function findAll() {
  return profiles;
}

function findById(id) {
  return profiles.find((p) => p.id === id);
}

function create({ name, email, title, bio }) {
  const profile = { id: nextId++, name, email, title, bio };
  profiles.push(profile);
  return profile;
}

function update(id, { name, email, title, bio }) {
  const profile = findById(id);
  if (!profile) return null;
  Object.assign(profile, { name, email, title, bio });
  return profile;
}

function remove(id) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;
  profiles.splice(index, 1);
  return true;
}

module.exports = { findAll, findById, create, update, remove };