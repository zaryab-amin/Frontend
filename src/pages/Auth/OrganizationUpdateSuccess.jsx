import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  useVerifySubscriptionMutation,
  useVerifyUpdateSubscriptionMutation,
} from "../../features/subscription/subsriptionAPISlice";

const OrganizationUpdateSubscriptionSuccess = () => {
  const { organizationId } = useParams();

  const [verifyUpdateSubscription] = useVerifyUpdateSubscriptionMutation();

  useEffect(() => {
    console.log("PaymentSuccessPage", organizationId);
    if (organizationId) {
      const body = {
        organizationId,
      };
      const paymentData = verifyUpdateSubscription(body).unwrap();
    }
  }, []);
  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center bg-green-100">
      <h1 className="text-4xl font-bold text-green-600 mb-8">
        Payment Successful!
      </h1>
      <p className="text-lg text-gray-700 mb-4">
        Thank you for your purchase. Your Organization Id is:
      </p>
      <p className="text-2xl font-bold text-gray-900">{organizationId}</p>
    </div>
  );
};

export default OrganizationUpdateSubscriptionSuccess;
