import React, { useState } from "react";
import { BiPurchaseTagAlt } from "react-icons/bi";
import { loadStripe } from "@stripe/stripe-js";
import { useCreatePurchaseMutation } from "../../../../features/purchase/createPurchaseApiSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import ButtonLoader from "../../../../components/Others/ButtonLoader";
import { Divider } from "antd";

const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise = loadStripe(stripeKey);

const PaymentModal = ({ setPaymentModel, courseId, course, ...rest }) => {
  const [couponCode, setCouponCode] = useState(null);
  const [validCoupon, setValidCoupon] = useState(true);
  const [createPurchase, { isLoading }] = useCreatePurchaseMutation();

  const navigate = useNavigate();

  const handleCheckout = async () => {
    console.log("stripe------>", stripeKey);
    const stripe = await stripePromise;

    try {
      const body = {
        courseId,
        couponCode,
      };

      const purchaseData = await createPurchase(body).unwrap();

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
        navigate("/training");
      }
    } catch (error) {
      toast.error(error.data.message);
      //   setError("Something went wrong");
    }
  };

  console.log(course);

  const handleCouponCodeChange = (e) => {
    const enteredCouponCode = e.target.value;

    if (enteredCouponCode.includes(" ")) {
      setValidCoupon(false);
    } else if (enteredCouponCode.length > 10) {
      setValidCoupon(false);
    } else {
      setValidCoupon(true);
    }
    setCouponCode(enteredCouponCode);
  };

  return (
    <div className="flex flex-col items-center py-[4%]">
      <div className="border-[6px] p-2 rounded-full border-green-500">
        <BiPurchaseTagAlt className="w-[30px] h-[30px] text-green-500" />
      </div>

      {course?.courseType === "free" ? (
        <>
          <p className="block text-heading font-poppins text-center md:text-[14px] text-[15px] font-[500] my-3 w-full">
            You are about to enroll in a free course. Enjoy access to all course
            materials at no cost. Click 'Enroll for Free' to proceed with your
            enrollment.
          </p>
        </>
      ) : (
        <div className="w-[98%] mb-4 text-left">
          <label
            htmlFor="couponCode"
            className="block text-heading font-poppins md:text-[18px] text-[15px] font-bold my-3 w-full"
          >
            Enter Coupon Code to avail 20% discount (Optional)
          </label>
          <input
            onChange={handleCouponCodeChange}
            placeholder="Enter Coupon Code"
            value={couponCode}
            className={`border-[1px] my-[1%] rounded-lg py-1 px-3 w-[100%] border-1 border-lightGray focus:border-lightGray ${
              validCoupon === false ? "border-red-500" : ""
            } text-[23px]`}
            size="10"
          />
          {validCoupon === false && (
            <p className="text-red text-sm mt-1">
              Please enter a valid coupon code.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-row justify-center w-[100%] mt-1">
        <button
          className="text-violet border-[1px] border-violet rounded-lg w-[48%] p-2 mx-2 transition-colors duration-300 hover:bg-violet hover:text-white"
          onClick={() => setPaymentModel(false)}
        >
          Cancel
        </button>
        <button
          className={`bg-green-500 rounded-lg w-[48%] p-2 mx-2 text-white transition-colors duration-300 hover:bg-green-600 flex items-center justify-center ${
            validCoupon === false ? "cursor-not-allowed" : "cursor-pointer"
          }`}
          onClick={handleCheckout}
          disabled={isLoading}
        >
          {isLoading ? (
            <ButtonLoader />
          ) : (
            <p className="text-[15px] font-medium">
              {course?.courseType === "free" ? "Enroll for Free" : "Buy Course"}
            </p>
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

export default PaymentModal;
