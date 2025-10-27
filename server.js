const express = require('express');
const mongoose = require('mongoose');
const reservationRoutes = require('./routes/reservationRoutes');
const authRoutes = require('./routes/authRoutes');
const authenticate = require('./middleware/authMiddleware');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/reservations', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error(err));

// Routes
app.use('/auth', authRoutes);
app.use('/reservations', authenticate, reservationRoutes);

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});