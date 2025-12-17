import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  useEditOrganizationMutation,
  useRegisterOrganizationMutation,
} from "../../../../features/organization/organizationAPISlice";

const EditOrganizationForm = ({
  setEditModal,
  organization,
  refetch,
  ...rest
}) => {
  const [name, setName] = useState(organization.name);
  const [email, setEmail] = useState(organization.email);
  const [phoneNumber, setPhoneNumber] = useState(organization.phoneNumber);
  const [address, setAddress] = useState(organization.address);
  const [city, setCity] = useState(organization.city);
  const [country, setCountry] = useState(organization.country);

  const [editOrganization, { isLoading }] = useEditOrganizationMutation();

  const handleSubmit = async () => {
    try {
      const body = {
        organizationId: organization.organizationId,
        name,
        email,
        phoneNumber,
        address,
        city,
        country,
      };
      console.log(body);
      const resp = await editOrganization(body).unwrap();
      toast.success(resp.message);
      refetch();
      setEditModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  console.log(organization);
  return (
    <form className="p-6">
      <h2 className="text-lg font-bold mb-4">Edit Organization</h2>
      <div className="flex flex-col flex-wrap mb-4">
        <div className="w-full  px-3 mb-6 md:mb-0">
          <label className="block font-bold mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border py-2 px-3 w-full rounded-lg "
          />
        </div>
        <div className="w-full px-3 my-4">
          <label className="block font-bold mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border py-2 px-3 w-full rounded-lg "
          />
        </div>
      </div>
      <div className="flex justify-end px-4">
        <button
          type="button"
          className=" bg-white border-[1px] border-red w-[20%] rounded-md text-red mx-2"
          onClick={() => setEditModal(false)}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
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
            <p className="text-[15px] font-medium">Edit Organization</p>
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

export default EditOrganizationForm;
