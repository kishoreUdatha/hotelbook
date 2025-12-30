const Stripe = require('stripe');
const logger = require('./logger');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Create a payment intent
 */
exports.createPaymentIntent = async (amount, currency = 'USD', metadata = {}) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: currency.toLowerCase(),
      metadata,
      automatic_payment_methods: {
        enabled: true,
      }
    });

    logger.info(`Payment intent created: ${paymentIntent.id}`);

    return paymentIntent;
  } catch (error) {
    logger.error('Stripe payment intent creation failed:', error);
    throw error;
  }
};

/**
 * Confirm a payment intent
 */
exports.confirmPaymentIntent = async (paymentIntentId, paymentMethodId) => {
  try {
    const paymentIntent = await stripe.paymentIntents.confirm(paymentIntentId, {
      payment_method: paymentMethodId
    });

    logger.info(`Payment intent confirmed: ${paymentIntentId}`);

    return paymentIntent;
  } catch (error) {
    logger.error('Stripe payment confirmation failed:', error);
    throw error;
  }
};

/**
 * Retrieve a payment intent
 */
exports.retrievePaymentIntent = async (paymentIntentId) => {
  try {
    return await stripe.paymentIntents.retrieve(paymentIntentId);
  } catch (error) {
    logger.error('Stripe payment intent retrieval failed:', error);
    throw error;
  }
};

/**
 * Cancel a payment intent
 */
exports.cancelPaymentIntent = async (paymentIntentId) => {
  try {
    const paymentIntent = await stripe.paymentIntents.cancel(paymentIntentId);

    logger.info(`Payment intent cancelled: ${paymentIntentId}`);

    return paymentIntent;
  } catch (error) {
    logger.error('Stripe payment cancellation failed:', error);
    throw error;
  }
};

/**
 * Create a refund
 */
exports.createRefund = async (paymentIntentId, amount = null, reason = null) => {
  try {
    const refundData = {
      payment_intent: paymentIntentId
    };

    if (amount) {
      refundData.amount = Math.round(amount * 100); // Convert to cents
    }

    if (reason) {
      refundData.reason = reason;
    }

    const refund = await stripe.refunds.create(refundData);

    logger.info(`Refund created: ${refund.id} for payment ${paymentIntentId}`);

    return refund;
  } catch (error) {
    logger.error('Stripe refund creation failed:', error);
    throw error;
  }
};

/**
 * Retrieve a refund
 */
exports.retrieveRefund = async (refundId) => {
  try {
    return await stripe.refunds.retrieve(refundId);
  } catch (error) {
    logger.error('Stripe refund retrieval failed:', error);
    throw error;
  }
};

/**
 * Create a customer
 */
exports.createCustomer = async (email, name, metadata = {}) => {
  try {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata
    });

    logger.info(`Stripe customer created: ${customer.id}`);

    return customer;
  } catch (error) {
    logger.error('Stripe customer creation failed:', error);
    throw error;
  }
};

/**
 * Retrieve a customer
 */
exports.retrieveCustomer = async (customerId) => {
  try {
    return await stripe.customers.retrieve(customerId);
  } catch (error) {
    logger.error('Stripe customer retrieval failed:', error);
    throw error;
  }
};

/**
 * Attach payment method to customer
 */
exports.attachPaymentMethod = async (paymentMethodId, customerId) => {
  try {
    const paymentMethod = await stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId
    });

    logger.info(`Payment method ${paymentMethodId} attached to customer ${customerId}`);

    return paymentMethod;
  } catch (error) {
    logger.error('Payment method attachment failed:', error);
    throw error;
  }
};

/**
 * Construct webhook event
 */
exports.constructWebhookEvent = (payload, signature) => {
  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret) {
      throw new Error('Stripe webhook secret not configured');
    }

    return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    logger.error('Webhook event construction failed:', error);
    throw error;
  }
};

/**
 * Get payment method details
 */
exports.retrievePaymentMethod = async (paymentMethodId) => {
  try {
    return await stripe.paymentMethods.retrieve(paymentMethodId);
  } catch (error) {
    logger.error('Payment method retrieval failed:', error);
    throw error;
  }
};

module.exports.stripe = stripe;
