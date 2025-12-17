import React, { useState } from "react";
import { useUpdateSubscriptionMutation } from "../../../../features/subscription/subsriptionAPISlice";
import { ToastContainer, toast } from "react-toastify";
import ButtonLoader from "../../../../components/Others/ButtonLoader";
import { loadStripe } from "@stripe/stripe-js";

const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise = loadStripe(stripeKey);
const SubscribeUserModal = ({ setUserModal, setOpenModal, organizationId }) => {
  const [numberOfUsers, setNumberofUsers] = useState(0);
  const [updateSubscription, { isLoading }] = useUpdateSubscriptionMutation();
  const handleSubmit = async () => {
    const stripe = await stripePromise;
    if (numberOfUsers <= 0) {
      toast.error("Please enter number of users");
      return;
    }
    const body = {
      organizationId,
      newQuantity: numberOfUsers,
    };
    console.log(body);
    try {
      const resp = await updateSubscription(body).unwrap();
      toast.success(resp.message);
      setUserModal(false);
      //   setOpenModal(false);
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <form className="p-6">
      <h2 className="text-lg font-bold mb-4">Add User</h2>
      <div className="flex flex-col flex-wrap mb-4">
        <div className="w-full  px-3 mb-6 md:mb-0">
          <label className="block font-bold mb-2">Number of Users</label>
          <input
            type="number"
            name="numberOfUsers"
            value={numberOfUsers}
            onChange={(e) => {
              const inputVal = parseInt(e.target.value);
              if (inputVal > 0) {
                setNumberofUsers(inputVal);
              } else if (e.target.value === "") {
                setNumberofUsers("");
              }
            }}
            className="border py-2 px-3 w-full rounded-lg "
          />
        </div>
      </div>
      <div className="flex justify-end px-4">
        <button
          type="button"
          className=" bg-white border-[1px] border-red w-[20%] rounded-md text-red mx-2"
          onClick={() => {
            // setOpenModal(false);
            setUserModal(false);
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="bg-violet text-white py-2 px-4 w-[20%] rounded-md hover:bg-blue-700"
        >
          {isLoading ? (
            <ButtonLoader />
          ) : (
            <p className="text-[15px]  font-poppins font-semibold">Add User</p>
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
    </form>
  );
};

export default SubscribeUserModal;
