const Payment = require('../models/Payment');
const stripeService = require('../services/stripeService');
const logger = require('../utils/logger');

class PaymentController {
  async createPayment(req, res, next) {
    try {
      const { bookingId, userId, amount, currency = 'USD', metadata } = req.body;

      if (!bookingId || !userId || !amount) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_REQUEST',
            message: 'Missing required fields: bookingId, userId, amount',
          },
        });
      }

      // Create payment intent with Stripe
      const paymentIntent = await stripeService.createPaymentIntent(
        amount,
        currency,
        { bookingId, userId, ...metadata }
      );

      // Create payment record
      const payment = await Payment.create({
        bookingId,
        userId,
        amount,
        currency,
        status: 'pending',
        stripePaymentIntentId: paymentIntent.id,
        metadata,
      });

      logger.info('Payment created', { paymentId: payment._id, bookingId });

      res.status(201).json({
        success: true,
        data: {
          payment,
          clientSecret: paymentIntent.client_secret,
        },
      });
    } catch (error) {
      logger.error('Error creating payment:', error);
      next(error);
    }
  }

  async getPayment(req, res, next) {
    try {
      const { id } = req.params;

      const payment = await Payment.findById(id);

      if (!payment) {
        return res.status(404).json({
          success: false,
          error: {
            code: 'PAYMENT_NOT_FOUND',
            message: 'Payment not found',
          },
        });
      }

      res.json({
        success: true,
        data: payment,
      });
    } catch (error) {
      logger.error('Error fetching payment:', error);
      next(error);
    }
  }

  async getPaymentsByBooking(req, res, next) {
    try {
      const { bookingId } = req.params;

      const payments = await Payment.find({ bookingId }).sort({ createdAt: -1 });

      res.json({
        success: true,
        data: payments,
      });
    } catch (error) {
      logger.error('Error fetching payments by booking:', error);
      next(error);
    }
  }

  async getPaymentsByUser(req, res, next) {
    try {
      const { userId } = req.params;
      const { page = 1, limit = 10 } = req.query;

      const skip = (page - 1) * limit;

      const payments = await Payment.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit));

      const total = await Payment.countDocuments({ userId });

      res.json({
        success: true,
        data: {
          payments,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            pages: Math.ceil(total / limit),
          },
        },
      });
    } catch (error) {
      logger.error('Error fetching payments by user:', error);
      next(error);
    }
  }

  async refundPayment(req, res, next) {
    try {
      const { id } = req.params;
      const { amount } = req.body;

      const payment = await Payment.findById(id);

      if (!payment) {
        return res.status(404).json({
          success: false,
          error: {
            code: 'PAYMENT_NOT_FOUND',
            message: 'Payment not found',
          },
        });
      }

      if (payment.status !== 'succeeded') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_PAYMENT_STATUS',
            message: 'Only succeeded payments can be refunded',
          },
        });
      }

      // Create refund with Stripe
      const refund = await stripeService.createRefund(
        payment.stripeChargeId,
        amount
      );

      // Update payment record
      payment.status = 'refunded';
      payment.stripeRefundId = refund.id;
      payment.refundedAt = new Date();
      await payment.save();

      logger.info('Payment refunded', { paymentId: payment._id });

      res.json({
        success: true,
        data: payment,
      });
    } catch (error) {
      logger.error('Error refunding payment:', error);
      next(error);
    }
  }

  async handleWebhook(req, res, next) {
    try {
      const signature = req.headers['stripe-signature'];
      const payload = req.body;

      const event = await stripeService.constructWebhookEvent(payload, signature);

      logger.info('Webhook event received', { type: event.type });

      switch (event.type) {
        case 'payment_intent.succeeded':
          await this.handlePaymentSucceeded(event.data.object);
          break;
        case 'payment_intent.payment_failed':
          await this.handlePaymentFailed(event.data.object);
          break;
        case 'charge.refunded':
          await this.handleChargeRefunded(event.data.object);
          break;
        default:
          logger.info('Unhandled webhook event type', { type: event.type });
      }

      res.json({ received: true });
    } catch (error) {
      logger.error('Error handling webhook:', error);
      res.status(400).json({
        success: false,
        error: {
          code: 'WEBHOOK_ERROR',
          message: error.message,
        },
      });
    }
  }

  async handlePaymentSucceeded(paymentIntent) {
    try {
      const payment = await Payment.findOne({
        stripePaymentIntentId: paymentIntent.id,
      });

      if (payment) {
        payment.status = 'succeeded';
        payment.stripeChargeId = paymentIntent.latest_charge;
        payment.processedAt = new Date();
        await payment.save();

        logger.info('Payment succeeded', { paymentId: payment._id });
      }
    } catch (error) {
      logger.error('Error handling payment succeeded:', error);
    }
  }

  async handlePaymentFailed(paymentIntent) {
    try {
      const payment = await Payment.findOne({
        stripePaymentIntentId: paymentIntent.id,
      });

      if (payment) {
        payment.status = 'failed';
        payment.failureReason = paymentIntent.last_payment_error?.message;
        await payment.save();

        logger.info('Payment failed', { paymentId: payment._id });
      }
    } catch (error) {
      logger.error('Error handling payment failed:', error);
    }
  }

  async handleChargeRefunded(charge) {
    try {
      const payment = await Payment.findOne({
        stripeChargeId: charge.id,
      });

      if (payment) {
        payment.status = 'refunded';
        payment.refundedAt = new Date();
        await payment.save();

        logger.info('Charge refunded', { paymentId: payment._id });
      }
    } catch (error) {
      logger.error('Error handling charge refunded:', error);
    }
  }
}

module.exports = new PaymentController();
