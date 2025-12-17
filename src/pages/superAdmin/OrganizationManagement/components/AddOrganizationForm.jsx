import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRegisterOrganizationMutation } from "../../../../features/organization/organizationAPISlice";

const AddOrganizationForm = ({ setAddModal, refetch, ...rest }) => {
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [address, setAddress] = useState(null);
  const [city, setCity] = useState(null);
  const [country, setCountry] = useState(null);

  const [registerOrganization, { isLoading }] =
    useRegisterOrganizationMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!isValidEmail) {
        console.log("isValidEmail--------------->", isValidEmail);
        toast.error("Enter a valid Email Address");
        return;
      }
      const body = {
        name,
        email,
      };
      console.log(body);
      const resp = await registerOrganization(body).unwrap();
      toast.success(resp.message);
      refetch();
      setAddModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEmail = (event) => {
    const { name, value } = event.target;
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    const isValidEmail = emailRegex.test(value);
    setIsValidEmail(isValidEmail);
    setEmail(event.target.value);
  };

  return (
    <form className="p-6" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold mb-4">Add Organization</h2>
      <div className="flex flex-col flex-wrap mb-4">
        <div className="w-full  px-3 mb-6 md:mb-0">
          <label className="block font-bold mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border py-2 px-3 w-full rounded-lg "
            required
          />
        </div>
        <div className="w-full px-3 my-4">
          <label className="block font-bold mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleEmail}
            className="border py-2 px-3 w-full rounded-lg "
            required
          />
          {isValidEmail === false && (
            <p className="text-red text-sm mt-1">
              Please enter a valid email address.
            </p>
          )}
        </div>
      </div>
      <div className="flex justify-end px-4">
        <button
          type="button"
          className=" bg-white border-[1px] border-red w-[20%] rounded-md text-red mx-2"
          onClick={() => setAddModal(false)}
        >
          Cancel
        </button>
        <button
          type="submit"
          className=" w-[30%] bg-violet py-[1.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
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
            <p className="text-[15px] font-medium">Add Organization</p>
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

export default AddOrganizationForm;
