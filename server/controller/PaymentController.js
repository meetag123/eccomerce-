import { Payment } from "../models/PaymentModel.js";
import { instance } from "../server.js"
import crypto from 'crypto'


export const checkout = async (req, res) => {
    const option = {
        amount: Number(req.body.amount * 100),
        currency: "INR",

    };
    const order = await instance.orders.create(option);
    res.status(200).json({
        success: true,
        order,
        message: "order create succesfully"

    })
}
export const PaymentVerification = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        // Create the expected signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_API_SECRET)
            .update(body.toString())
            .digest('hex');

        const authenticate = expectedSignature === razorpay_signature
        if (authenticate) {


            await Payment.create({
                razorpay_order_id, razorpay_payment_id, razorpay_signature

            })
             res.redirect(`http://localhost:5173/paymentsuccess?reference=${razorpay_payment_id}`);


        }
        else {
            res.status(400).json({
                success: false,
                message: "Invalid payment signature"

            })
        }
    } catch (error) {
        console.error("Verification error:", error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
}