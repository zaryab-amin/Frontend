import { IconCircleCheck } from "@tabler/icons-react";
import { Modal, Button, Text, Center, Box, Loader, TextInput } from "@mantine/core";
import { loadStripe } from "@stripe/stripe-js";
import { API_URL } from "../../config";
import { api } from "../../config/api";
import { useMutation } from "@tanstack/react-query";
import { showNotification } from "@mantine/notifications";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

// Get the Prescient platform Stripe key from environment variables
const prescientStripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;

export default function PurchaseModal({ opened, close, courseId }) {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState("");

  const { mutate: submitRequest, isLoading } = useMutation(
    async (body) => {
      if (!courseId) {
        throw new Error("Invalid course ID");
      }
      const response = await api.post(`${API_URL}/purchase/`, body);
      return response.data;
    },
    {
      onSuccess: async (purchaseData) => {
        console.log("Purchase Data:", purchaseData);
        const { sessionId, publishableKey } = purchaseData;

        if (!sessionId) {
          // Free purchase case - navigate directly to course
          navigate(`/course/${courseId}/overview`);
          showNotification({
            title: "Course Added",
            message: "You now have access to this course.",
            color: "green",
          });
          close();
          return;
        }

        // Determine which Stripe key to use
        const stripeKey = publishableKey || prescientStripeKey;
        if (sessionId && !publishableKey) {
          console.warn("Backend did not provide a publishable key, using fallback.");
        }
        console.log("Using Stripe key:", stripeKey);

        // Load Stripe with the appropriate key
        const stripe = await loadStripe(stripeKey);

        if (!stripe) {
          showNotification({
            title: "Payment Error",
            message: "Failed to initialize payment processor",
            color: "red",
          });
          return;
        }

        // Redirect to checkout
        const result = await stripe.redirectToCheckout({ sessionId });
        if (result.error) {
          showNotification({
            title: "Payment Error",
            message: result.error.message,
            color: "red",
          });
        } else {
          showNotification({
            title: "Payment Initiated",
            message: "Redirecting to payment gateway...",
            color: "green",
          });
        }

        close(); // Close the modal
      },
      onError: (error) => {
        console.error("Payment submission error:", error);
        const errorMessage =
          error.response?.status === 404
            ? "Course not found or you don’t have access. Please check the course or contact support."
            : error.response?.data?.message ||
              error.message ||
              "Unable to process your purchase. Please try again later.";
        showNotification({
          title: "Payment Submission Failed",
          message: errorMessage,
          color: "red",
        });
      },
    }
  );

  const handleCheckout = async () => {
    try {
      const trimmedCoupon = couponCode.trim();
      const body = {
        courseId,
        ...(trimmedCoupon && { coupon: trimmedCoupon }), // Only add if couponCode is not empty
      };
      submitRequest(body);
    } catch (error) {
      console.error("Checkout Error:", error);
      showNotification({
        title: "Error",
        message: "Unable to process checkout. Please try again.",
        color: "red",
      });
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={close}
      withCloseButton={false}
      centered
      overlayProps={{ color: "rgba(0, 0, 0, 0.6)", opacity: 0.6 }}
      classNames={{
        content: "rounded-2xl bg-white shadow-xl p-6",
        body: "p-0",
      }}
      styles={{
        root: {
          backgroundColor: "#1e1e1e",
        },
        inner: {
          // backgroundColor: "#1e1e1e",
          borderRadius: "8px",
        },
        body: {
          backgroundColor: "#1A1A1B", // ✅ dark body
          color: "#fff",
          padding: "20px",
          minHeight: "100%",          // ✅ make body fill content area
        },
        content: {
          backgroundColor: "#1A1A1B", // ✅ dark content
          padding: 0,
          width: "90vw",
          maxWidth: "1100px",
          maxHeight: "90vh",
          overflowY: "auto",
        },
      }}
      size="lg"
      radius="lg"
    >
      <Center>
        <div className="flex flex-col items-center space-y-6 w-full max-w-md">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <IconCircleCheck className="w-10 h-10 text-green-600" aria-hidden="true" />
          </div>

          <Text size="xl" fw={600} c="white">
            Ready to Begin?
          </Text>

          <Text size="sm" className="text-gray-300" ta="center">
            Complete your enrollment process by clicking the button below. You'll gain instant access to all course materials and live sessions.
          </Text>

          {isLoading && (
            <Text size="sm" className="text-gray-300" ta="center">
              Processing your request, please wait...
            </Text>
          )}


          <Box className="flex w-full gap-4 mt-6">
            <Button
              onClick={close}
              disabled={isLoading}
              className="flex-1 border border-red-500 text-red-500 bg-transparent hover:bg-red-500 hover:text-white transition-colors rounded-lg"
            >
              Cancel
            </Button>

            <Button
              onClick={handleCheckout}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              disabled={isLoading || !courseId}
            >
              {isLoading ? <Loader size="xs" color="white" /> : "Proceed to Course"}
            </Button>
          </Box>
        </div>
      </Center>
    </Modal>
  );
}
