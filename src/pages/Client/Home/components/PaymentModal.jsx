import React from "react";
import { BiPurchaseTagAlt } from "react-icons/bi";
import { loadStripe } from "@stripe/stripe-js";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { useCreateQuizPurchaseMutation } from "../../../../features/quizes/purchaseQuizApiSlice";
import ButtonLoader from "../../../../components/Others/ButtonLoader";


const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise = loadStripe(stripeKey);

const PaymentQuizModal = ({ setPaymentModel, quizId, ...rest }) => {
  const [createQuizPurchase, { isLoading }] = useCreateQuizPurchaseMutation();

  const navigate = useNavigate();

  const handleCheckout = async () => {
    const stripe = await stripePromise;

    try {
      const body = {
        quizId,
      };

      const purchaseData = await createQuizPurchase(body).unwrap();

      console.log("purchase data: " + purchaseData);

      const { sessionId } = purchaseData;
      console.log(sessionId);
      if (sessionId) {
        const result = await stripe.redirectToCheckout({
          sessionId,
        });

        if (result.error) {
          console.log(result.error.message);
        }
      } else {
        navigate("/quizzes");
      }
    } catch (error) {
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
            <ButtonLoader />
          ) : (
            <p className="text-[15px] font-medium">Buy Quiz</p>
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

export default PaymentQuizModal;
