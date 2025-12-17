import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useVerifyQuizPaymentMutation } from "../../../../features/quizes/purchaseQuizApiSlice";

const QuizPaymentSuccessPage = () => {
  const { purchaseQuizId } = useParams();

  const [verifyQuizPayment] = useVerifyQuizPaymentMutation();

  useEffect(() => {
    console.log("PaymentSuccessPage", purchaseQuizId);
    if (purchaseQuizId) {
      const body = {
        purchaseQuizId,
      };
      const paymentData = verifyQuizPayment(body).unwrap();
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
      <p className="text-2xl font-bold text-gray-900">{purchaseQuizId}</p>
    </div>
  );
};

export default QuizPaymentSuccessPage;
