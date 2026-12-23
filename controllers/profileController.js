const Profile = require('../models/profileModel');

function getAll(req, res) {
  res.json(Profile.findAll());
}

function getOne(req, res) {
  const profile = Profile.findById(Number(req.params.id));
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.json(profile);
}

function create(req, res) {
  const profile = Profile.create(req.body);
  res.status(201).location(`/api/profiles/${profile.id}`).json(profile);
}

function update(req, res) {
  const profile = Profile.update(Number(req.params.id), req.body);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.json(profile);
}

function remove(req, res) {
  const removed = Profile.remove(Number(req.params.id));
  if (!removed) return res.status(404).json({ error: 'Profile not found' });
  res.status(204).send();
}

module.exports = { getAll, getOne, create, update, remove };