import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { showNotification } from "@mantine/notifications";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../components/CustomToast";

// API call function to verify payment
const verifyPayment = async (body) => {
  const response = await api.put(`${API_URL}/purchase/verify-payment`, body);
  return response.data;
};

const PaymentSuccessPage = () => {
  const { purchaseId } = useParams(); // Retrieve purchaseId from route params

  // Initialize the mutation using useMutation hook from tanstack/react-query
  const {
    mutate: verifyPaymentMutation,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useMutation(verifyPayment, {
    onSuccess: (data) => {
      console.log("Payment verification successful:", data);
      showSuccessNotification("Your payment has been verified successfully!");
    },
    onError: (error) => {
      console.error("Error verifying payment:", error);
      showErrorNotification("Payment Verification Failed");
    },
  });

  // Trigger payment verification on component mount
  useEffect(() => {
    console.log("PaymentSuccessPage", purchaseId);
    if (purchaseId) {
      verifyPaymentMutation({ purchaseId });
    }
  }, [purchaseId, verifyPaymentMutation]); // Add dependencies

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center bg-green-100">
      {isLoading ? (
        <h1 className="text-4xl font-bold text-yellow-600 mb-8">
          Verifying...
        </h1>
      ) : isSuccess ? (
        <>
          <h1 className="text-4xl font-bold text-green-600 mb-8">
            Payment Successful!
          </h1>
          <p className="text-lg text-gray-700 mb-4">
            Thank you for your purchase. Your order number is:
          </p>
          <p className="text-2xl font-bold text-gray-900">{purchaseId}</p>
        </>
      ) : isError ? (
        <h1 className="text-4xl font-bold text-red-600 mb-8">
          Payment Verification Failed
        </h1>
      ) : null}
    </div>
  );
};

export default PaymentSuccessPage;
