import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEditUserMutation } from "../../../../features/users/editUserApiSlcie";

const EditUser = ({ setEditModal, user, refetch, organizationId, ...rest }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [userRole, setUserRole] = useState(user.role);

  const [editUser] = useEditUserMutation();

  const handleSubmit = async () => {
    try {
      const body = {
        userId: user._id,
        name,
        email,
        userType: "organization",
        organization: organizationId,
        userRole: userRole,
      };
      console.log(body);
      const resp = await editUser(body).unwrap();
      toast.success(resp.message);
      refetch();
      setEditModal(false);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <form className="p-6">
      <h2 className="text-lg font-bold mb-4">Edit User</h2>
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
            value={userRole}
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
          onClick={() => setEditModal(false)}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="bg-violet text-white py-2 px-4 w-[20%] rounded-md hover:bg-blue-700"
        >
          Edit User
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

export default EditUser;
