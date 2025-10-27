const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  table: { type: String, required: true },
});

module.exports = mongoose.model('Reservation', reservationSchema);