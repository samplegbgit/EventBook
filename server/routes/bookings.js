
const express = require('express');
const router = express.Router();

const {
    bookEvent,
    confirmBooking,
    getMyBookings,
    cancelBooking,
    sendBookingOTP
} = require('../controllers/bookingController');

const { protect, admin } = require('../middleware/auth');

// Send OTP before booking
router.post('/send-otp', protect, sendBookingOTP);

// Create booking
router.post('/', protect, bookEvent);

// Get logged-in user's bookings
router.get('/my', protect, getMyBookings);

// Get all bookings (admin only)
router.get('/', protect, admin, getMyBookings);

// Admin confirms booking
router.put('/:id/confirm', protect, admin, confirmBooking);

// Cancel booking
router.delete('/:id', protect, cancelBooking);

module.exports = router;
