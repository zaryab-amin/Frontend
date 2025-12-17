import { IconCircleCheck } from "@tabler/icons-react";
import { Modal, Button, Text, Center, Box, Loader } from "@mantine/core";
import { loadStripe } from "@stripe/stripe-js";
import { useMutation } from "@tanstack/react-query";
import { showNotification } from "@mantine/notifications";
import { useNavigate } from "react-router-dom"; // Navigation
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";

const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise = loadStripe(stripeKey);

export default function QuizPurchaseModal({ opened, close, quizId }) {
  const navigate = useNavigate(); // Initialize navigate

  const { mutate: submitRequest, isLoading } = useMutation(
    async (body) => {
      const response = await api.post(`${API_URL}/purchase-quiz/`, body);
      return response.data;
    },
    {
      onSuccess: async (purchaseData) => {
        console.log("Purchase Data:", purchaseData);
        const { sessionId } = purchaseData;
        const stripe = await stripePromise;

        if (sessionId) {
          const result = await stripe.redirectToCheckout({ sessionId });
          if (result.error) {
            showNotification({
              title: "Payment Error",
              message: result.error.message,
              color: "red",
            });
          }
        } else {
          navigate("/quizzes?status=success&type=purchased");
        }

        showNotification({
          title: "Payment Initiated",
          message: "Redirecting to payment gateway...",
          color: "green",
        });

        close(); // Close the modal
      },
      onError: (error) => {
        console.error("Payment submission error:", error);
        showNotification({
          title: "Payment Submission Failed",
          message: "Unable to process your purchase. Please try again later.",
          color: "red",
        });
      },
    }
  );

  const handleCheckout = async () => {
    try {
      console.log("Stripe Key:", stripeKey);
      const stripe = await stripePromise;
      if (!stripe) throw new Error("Failed to load Stripe");

      const body = { quizId };
      submitRequest(body); // Trigger purchase request
    } catch (error) {
      console.error("Stripe Error:", error);
      showNotification({
        title: "Stripe Initialization Error",
        message: "Unable to initialize payment. Please try again.",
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
      overlayColor="rgba(0,0,0,0.5)"
      className="rounded-2xl  bg-gradient-to-br from-green-50 to-gray-100"
      size="lg"
      radius="lg"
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
    >
      <Center>
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <IconCircleCheck className="w-10 h-10 text-green-600" />
          </div>

          <Text size="xl" weight={500} c="white">
            Ready to Purchase
          </Text>

          <Text size="sm" className="text-gray-300" ta="center">
            Complete your purchase by clicking on the button below. You’ll be
            redirected to the payment gateway to complete the transaction.
          </Text>

          <Box
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              marginTop: 16,
            }}
          >
            <Button
              onClick={close}
              disabled={isLoading}
              className="flex-1 mr-2 border-[#FF5650] text-[#FF5650] bg-transparent hover:bg-[#FF5650] hover:text-white transition-colors"
            >
              Cancel
            </Button>

            <Button
              onClick={handleCheckout}
              style={{ flex: 1, marginLeft: 8 }}
              disabled={isLoading}
            >
              {isLoading ? <Loader size="xs" /> : "Proceed to Payment"}
            </Button>
          </Box>
        </div>
      </Center>
    </Modal>
  );
}
