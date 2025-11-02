import React, { useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const PaymentForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [clientSecret, setClientSecret] = useState(null);
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetch("http://localhost:5000/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: 500 * 100 }),
        })
            .then(res => res.json())
            .then(data => {
                console.log("🔍 Server Response:", data);
                setClientSecret(data.clientSecret);
            })
            .catch(err => console.error(err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!stripe || !elements || !clientSecret) {
            alert("Stripe not ready yet!");
            setLoading(false);
            return;
        }

        const card = elements.getElement(CardElement);
        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: { card },
        });

        if (error) {
            setMessage(error.message);
        } else if (paymentIntent.status === "succeeded") {
            setMessage("✅ Payment successful!");
        }

        setLoading(false);
    };

    // 🚀 Show loader until Stripe is ready
    if (!clientSecret) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <p className="text-lg text-gray-700 font-medium">Preparing payment...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"
            >
                <h2 className="text-2xl font-semibold text-center mb-6 text-gray-700">
                    Stripe Payment
                </h2>

                <div className="border border-gray-300 rounded-md p-3 mb-5">
                    <CardElement
                        options={{
                            style: {
                                base: {
                                    fontSize: "16px",
                                    color: "#424770",
                                    "::placeholder": { color: "#9ca3af" },
                                },
                                invalid: { color: "#e53e3e" },
                            },
                        }}
                    />
                </div>

                <button
                    disabled={!stripe || loading || !clientSecret}
                    className={`w-full py-3 text-white font-medium rounded-md transition duration-300 ${loading || !clientSecret
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700"
                        }`}
                >
                    {loading ? "Processing..." : "Pay $500"}
                </button>

                {message && (
                    <p
                        className={`text-center mt-4 font-medium ${message.includes("successful") ? "text-green-600" : "text-red-500"
                            }`}
                    >
                        {message}
                    </p>
                )}
            </form>
        </div>
    );
};

export default PaymentForm;
