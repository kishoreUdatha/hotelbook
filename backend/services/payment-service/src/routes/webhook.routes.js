const express = require('express');
const paymentController = require('../controllers/payment.controller');

const router = express.Router();

// Webhook route (raw body needed for Stripe signature verification)
router.post('/stripe', express.raw({ type: 'application/json' }), paymentController.handleWebhook.bind(paymentController));

module.exports = router;
