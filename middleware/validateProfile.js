function validateProfile(req, res, next) {
  const { name, email, title, bio } = req.body ?? {};

  for (const [key, value] of Object.entries({ name, email, title, bio })) {
    if (typeof value !== 'string' || !value.trim()) {
      return res.status(400).json({ error: `${key} is required and must be a non-empty string` });
    }
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'email is invalid' });
  }

  next();
}

module.exports = validateProfile;