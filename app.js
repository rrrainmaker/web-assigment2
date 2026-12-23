const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status ?? 500;
  res.status(status).json({ error: status < 500 ? err.message : 'Server error' });
});

app.listen(PORT, (err) => {
  if (err) {
    console.error(err.message);
    return;
  }
  console.log(`Server is running at http://localhost:${PORT}`);
});