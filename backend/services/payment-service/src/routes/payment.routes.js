const express = require('express');
const paymentController = require('../controllers/payment.controller');

const router = express.Router();

// Payment routes
router.post('/', paymentController.createPayment.bind(paymentController));
router.get('/:id', paymentController.getPayment.bind(paymentController));
router.get('/booking/:bookingId', paymentController.getPaymentsByBooking.bind(paymentController));
router.get('/user/:userId', paymentController.getPaymentsByUser.bind(paymentController));
router.post('/:id/refund', paymentController.refundPayment.bind(paymentController));

module.exports = router;
