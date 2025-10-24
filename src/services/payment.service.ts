import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export const createPaymentIntent = async (amount: number, currency: string, description: string) => {
  return await stripe.paymentIntents.create({
    amount,
    currency,
    description
  });
};
