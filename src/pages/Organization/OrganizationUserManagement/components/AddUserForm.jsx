import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useGetAllOrganizationsQuery } from "../../../../features/organization/organizationAPISlice";
import {
  useRegisterAdminMutation,
  useRegisterUserMutation,
} from "../../../../features/auth/authApiSlice";
import ButtonLoader from "../../../../components/Others/ButtonLoader";
import { Modal } from "antd";
import PaymentModal from "./PaymentModal";

const AddUser = ({ setAddModal, refetch, organizationId, ...rest }) => {
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const [registerAdmin, { isLoading: adminLoading }] =
    useRegisterAdminMutation();

  const { data } = useGetAllOrganizationsQuery();

  const handleSubmit = async () => {
    try {
      const body = {
        name,
        email,
        userType: "organization",
        hasAcceptedTerms: true,
        user: "admin",
        organization: organizationId,
        role: userRole,
      };
      console.log(body);
      if (body.role === "admin") {
        const resp = await registerAdmin(body).unwrap();
        toast.success(resp.message);
        refetch();
        setAddModal(false);
      } else {
        const resp = await registerUser(body).unwrap();
        toast.success(resp.message);
        refetch();
        setAddModal(false);
      }
    } catch (error) {
      toast.error(error.data.message);
      if (
        error.data.message === "You have reached the maximum number of users"
      ) {
        setOpenModal(true);
      }
      console.log(error);
    }
  };

  useEffect(() => {
    if (data) {
      setOrganizations(data.data);
    }
  }, [data]);
  return (
    <form className="p-6">
      <h2 className="text-lg font-bold mb-4">Add User</h2>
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
        <div className="w-full px-3 my-4">
          <label className="block font-bold mb-2">User Role</label>
          <select
            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block md:w-[100%] w-full md:py-3 py-3 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
            onChange={(e) => setUserRole(e.target.value)}
          >
            <option selected>Choose type</option>
            <option value="admin" className="text-black">
              Admin
            </option>
            <option value="user" className="text-black">
              User
            </option>
          </select>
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
          type="button"
          onClick={handleSubmit}
          className="bg-violet text-white py-2 px-4 w-[20%] rounded-md hover:bg-blue-700"
        >
          {isLoading || adminLoading ? (
            <ButtonLoader />
          ) : (
            <p className="text-[15px]  font-poppins font-semibold">Add User</p>
          )}
        </button>
      </div>
      <Modal
        title=""
        open={openModal}
        destroyOnClose={true}
        closable={false}
        footer={null}
        className="bg-input"
      >
        <PaymentModal
          setOpenModal={setOpenModal}
          organizationId={organizationId}
        />
      </Modal>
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

export default AddUser;
