import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useVerifyPaymentMutation } from "../../features/purchase/verifyPaymentApiSlice";
import {
  useVerifySubscriptionMutation,
  useVerifyUpdateSubscriptionMutation,
} from "../../features/subscription/subsriptionAPISlice";

const OrganizationUpdateSubscriptionCancel = () => {
  const { organizationId } = useParams();

  const [verifyUpdateSubscription] = useVerifyUpdateSubscriptionMutation();
  useEffect(() => {
    console.log("PaymentSuccessPage", organizationId);
    redirect(`/payment/cancel/${organizationId}`);

    if (organizationId) {
      const body = {
        organizationId,
      };
      const paymentData = verifyUpdateSubscription(body).unwrap();
    }
  }, []);
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
      <div className="bg-white p-6 rounded-md shadow-md">
        <h1 className="text-2xl font-bold mb-4">Payment Canceled</h1>
        <p className="text-gray-700 mb-4">
          Your payment has been canceled. Please try again later or contact
          support if you need assistance.
        </p>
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

export default OrganizationUpdateSubscriptionCancel;
