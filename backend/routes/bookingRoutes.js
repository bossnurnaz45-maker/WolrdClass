const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserBookings, createBooking, cancelBooking } = require('../controllers/bookingController');

router.get('/', auth, getUserBookings);
router.post('/', auth, createBooking);
router.delete('/:bookingId', auth, cancelBooking);

module.exports = router;