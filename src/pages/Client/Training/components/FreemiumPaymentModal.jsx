import React from "react";
import { BiPurchaseTagAlt } from "react-icons/bi";
import { loadStripe } from "@stripe/stripe-js";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { usePurchaseFreemiumMutation } from "../../../../features/purchase/purchaseFreemiumApiSLice";

// const stripePromise = loadStripe(
//   `pk_live_51MeVWIDtiFqFMkgV3TkKeAPIxmzY5O5DYfvwg5DwfMTp2oBZl8ISqx9Hb9Fkq1J6VCDOq8hcuS5NoK9Rr2GyVuEC00WTWrvFhk`
// );

const stripePromise = loadStripe(
  `pk_test_51MeVWIDtiFqFMkgVDDekY2e3qwAu5ZnGs6AXZXDnoYON1HiYFiKGsDPhhU6uQ6PbxRaxq016RPtXmxq6DxE3RSdq00MIRsYQIe`
);

const FreemiumPaymentModal = ({
  setPaymentModel,
  courseId,
  purchaseId,
  ...rest
}) => {
  const [purchaseFreemium, { isLoading }] = usePurchaseFreemiumMutation();

  const navigate = useNavigate();

  const handleCheckout = async () => {
    const stripe = await stripePromise;

    try {
      const body = {
        courseId,
        purchaseId,
      };

      console.log("body------->", body);
      const purchaseData = await purchaseFreemium(body).unwrap();
      console.log(purchaseData);

      const { sessionId } = purchaseData;
      if (sessionId) {
        const result = await stripe.redirectToCheckout({
          sessionId,
        });
        console.log("Reasult-------->", result);

        if (result.error) {
          console.log(result.error.message);
        }
      } else {
        console.log("response", purchaseData);
        navigate("/training");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.data.message);
      //   setError("Something went wrong");
    }
  };
  return (
    <div className="flex flex-col items-center py-[4%]">
      <div className="border-[6px] p-2 rounded-full border-green-500">
        <BiPurchaseTagAlt className="w-[30px] h-[30px] text-green-500" />
      </div>
      <p className="w-[80%] text-center mt-7 mb-3 font-bold text-[18px]">
        Are you sure ?
      </p>

      <div className="flex flex-row justify-center w-[100%] mt-3">
        <button
          className="text-violet border-[1px] border-violet rounded-lg w-[20%] p-2 mx-2 transition-colors duration-300 hover:bg-violet hover:text-white"
          onClick={() => setPaymentModel(false)}
        >
          Cancel
        </button>
        <button
          className="bg-green-500 rounded-lg w-[25%] p-2 mx-2 text-white transition-colors duration-300 hover:bg-green-600 flex items-center justify-center"
          onClick={handleCheckout}
        >
          {isLoading ? (
            <svg
              className="animate-spin h-5 w-5 mr-3 text-gray-500"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <circle
                className="animate-spin spinner"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          ) : (
            <p className="text-[15px] font-medium">Buy Course</p>
          )}
        </button>
      </div>
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
};

export default FreemiumPaymentModal;
