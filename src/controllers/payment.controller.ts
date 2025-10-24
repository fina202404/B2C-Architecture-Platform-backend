import { Request, Response } from "express";
import Stripe from "stripe";
import ENV from "../config/env.config";

const stripe = new Stripe(ENV.STRIPE_SECRET_KEY, { apiVersion: "2025-08-27.basil" });

export const createPaymentIntent = async (req: Request, res: Response) => {
  try {
    const { amount, currency, description } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      description,
    });

    return res.status(200).json({
      success: true,
      data: {
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
      },
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};