import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { showNotification } from "@mantine/notifications";
import { API_URL } from "../../../config";
import { api } from "../../../config/api";

const verifyPayment = async (body) => {
  const response = await api.put(`${API_URL}/purchase/verify-payment`, body);
  return response.data;
};

const CancelPayment = () => {
  const { purchaseId } = useParams();
  const navigate = useNavigate();

  const {
    mutate: verifyPaymentMutation,
    isLoading,
    isError,
  } = useMutation(verifyPayment, {
    onSuccess: (data) => {
      console.log("Payment verification successful:", data);
      showNotification({
        title: "Payment Canceled",
        message: "Your payment has been successfully canceled.",
        color: "green",
      });
      // Redirect to payment cancellation confirmation page
      navigate(`/payment/cancel/${purchaseId}`);
    },
    onError: (error) => {
      console.error("Error verifying payment:", error);
      showNotification({
        title: "Payment Cancellation Failed",
        message:
          "There was an issue processing your payment cancellation. Please try again.",
        color: "red",
      });
    },
  });

  useEffect(() => {
    console.log("CancelPaymentPage", purchaseId);
    if (purchaseId) {
      const body = { purchaseId };
      verifyPaymentMutation(body);
    }
  }, [purchaseId, verifyPaymentMutation]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
      <div className="bg-white p-6 rounded-md shadow-md">
        <h1 className="text-2xl font-bold mb-4">Payment Canceled</h1>
        {isLoading ? (
          <p className="text-gray-700 mb-4">Processing cancellation...</p>
        ) : isError ? (
          <p className="text-red-500 mb-4">
            Failed to process your cancellation. Please try again later.
          </p>
        ) : (
          <p className="text-gray-700 mb-4">
            Your payment has been canceled. Please try again later or contact
            support if you need assistance.
          </p>
        )}
        <Link
          to="/"
          className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-200"
        >
          Go back to home
        </Link>
      </div>
    </div>
  );
};

export default CancelPayment;
