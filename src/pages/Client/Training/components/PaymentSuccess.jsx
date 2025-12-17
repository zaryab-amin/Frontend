import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useVerifyPaymentMutation } from "../../../../features/purchase/verifyPaymentApiSlice";

const PaymentSuccessPage = () => {
  const { purchaseId } = useParams();

  const [verifyPayment] = useVerifyPaymentMutation();

  useEffect(() => {
    console.log("PaymentSuccessPage", purchaseId);
    if (purchaseId) {
      const body = {
        purchaseId,
      };
      const paymentData = verifyPayment(body).unwrap();
    }
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center bg-green-100">
      <h1 className="text-4xl font-bold text-green-600 mb-8">
        Payment Successful!
      </h1>
      <p className="text-lg text-gray-700 mb-4">
        Thank you for your purchase. Your order number is:
      </p>
      <p className="text-2xl font-bold text-gray-900">{purchaseId}</p>
    </div>
  );
};

export default PaymentSuccessPage;
