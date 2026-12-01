"use client";


import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PaymentAPI } from "@/app/services/api";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

export default function PaystackCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);

  useEffect(() => {
    const reference = searchParams.get("reference");
    if (reference) {
      const verifyPayment = async () => {
        try {
          const response = await PaymentAPI.verifyPayment(reference);
          if (response.data.payment.status === "success") {
            setSuccess(true);
            setPaymentDetails(response.data.payment);

            // 🕔 Delay 5 seconds before redirect
            setTimeout(() => {
              const publicationId = response.data.payment.metadata.publication_id;
              router.push(`/publications/${publicationId}`);
            }, 5000);
          } else {
            setError("We could not confirm your payment. Please try again.");
            setLoading(false);
          }
        } catch (err) {
          setError(err.response?.data?.detail || "We could not confirm your payment. Please try again.");
          setLoading(false);
        } finally {
          setLoading(false);
        }
      };
      verifyPayment();
    } else {
      setError("We could not find a payment reference for this payment.");
      setLoading(false);
    }
  }, [searchParams, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#F6E8E2] to-gray-100 p-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 text-center"
      >
        {/* Loading State */}
        {loading && !success && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center space-y-4"
          >
            <Loader2 className="w-12 h-12 text-[#9C3B22] animate-spin" />
            <h2 className="text-xl font-semibold text-gray-800">
              Checking your payment
            </h2>
            <p className="text-gray-500">
              Give us a moment while we confirm your payment…
            </p>
          </motion.div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center space-y-5"
          >
            <XCircle className="w-14 h-14 text-red-500" />
            <h2 className="text-2xl font-semibold text-gray-900">
              We could not confirm it
            </h2>
            <p className="text-gray-600">{error}</p>
            <button
              onClick={() => router.push("/payment/history")}
              className="mt-6 bg-red-500 hover:bg-red-600 text-white font-medium px-5 py-2.5 rounded-lg shadow transition-all duration-200"
            >
              See your payment history
            </button>
          </motion.div>
        )}

        {/* Success State with Book Animation */}
        {success && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center space-y-5"
          >
            <CheckCircle className="w-14 h-14 text-green-500" />
            <h2 className="text-2xl font-semibold text-gray-900">
              Payment done. Thank you!
            </h2>
            <p className="text-gray-600 mb-6">
              Taking you to your publication…
            </p>

            {/* Ticket-like Receipt */}
            {paymentDetails && (
              <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-sm mx-auto">
                <div className="text-center mb-4">
                  <div className="text-3xl mb-2">🎉</div>
                  <h3 className="text-lg font-bold text-gray-900">Thank you.</h3>
                  <p className="text-sm text-gray-600">Your payment went through.</p>
                </div>
                <div className="border-t-2 border-dashed border-gray-300 pt-4">
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                    <span className="font-medium">Receipt number</span>
                    <span>{paymentDetails.reference || 'N/A'}</span>
                    <span className="font-medium">Amount</span>
                    <span>₦{(paymentDetails.amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    <span className="font-medium">Date and time</span>
                    <span>{new Date(paymentDetails.created_at || Date.now()).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()} | {new Date(paymentDetails.created_at || Date.now()).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="mt-4 bg-[#F6E8E2] rounded-md p-2 text-sm text-gray-800 flex items-center justify-center">
                    <span className="mr-2">💳</span>
                    {paymentDetails.authorization ? `${paymentDetails.authorization.brand || 'Card'} ending in ${paymentDetails.authorization.last4 || 'XXXX'} Expiry: ${paymentDetails.authorization.exp_month || 'XX'}/${(paymentDetails.authorization.exp_year || 2000) % 100}` : 'Card details are not available'}
                  </div>
                  <div className="mt-4 flex justify-center">
                    <div className="flex space-x-px h-8 w-48 bg-white">
                      {Array.from({ length: 30 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-full bg-black"
                          style={{ width: `${Math.random() * 3 + 1}px` }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-center text-xs text-gray-500 mt-1">#{Math.random().toString(36).substring(2, 18).toUpperCase()}</p>
                </div>
              </div>
            )}

            {/* 📖 Animated book */}
            <motion.div
              className="relative w-full h-40 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="text-6xl"
                initial={{ x: "-100vw", rotateY: 0 }}
                animate={[
                  { x: "0vw", rotateY: 0, transition: { duration: 2, ease: "easeInOut" } },
                  { rotateY: 180, transition: { duration: 1.5, ease: "easeInOut", delay: 2 } },
                ]}
              >
                📖
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </motion.div>

      {/* Footer */}
      <p className="text-gray-400 text-sm mt-6">
        Powered by <span className="font-semibold text-[#9C3B22]">Paystack</span>
      </p>
    </div>
  );
}