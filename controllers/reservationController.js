const Reservation = require('../models/Reservation');

const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.json(reservations);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

const createReservation = async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();
    res.status(201).send('Reservation created');
  } catch (err) {
    res.status(500).send('Server error');
  }
};

module.exports = { getReservations, createReservation };