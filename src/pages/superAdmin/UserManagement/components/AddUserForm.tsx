import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEditUserMutation } from "../../../../features/users/editUserApiSlcie";
import {
  useGetAllOrganizationsQuery,
  useListOrganizationsQuery,
} from "../../../../features/organization/organizationAPISlice";
import {
  useRegisterAdminMutation,
  useRegisterUserMutation,
} from "../../../../features/auth/authApiSlice";
import ButtonLoader from "../../../../components/Others/ButtonLoader";

interface AddUserFormProps {
  setAddModal: (value: boolean) => void;
  refetch: () => void;
  [key: string]: unknown;
}

interface Organization {
  _id: string;
  name: string;
}

const AddUserForm: React.FC<AddUserFormProps> = ({ setAddModal, refetch, ...rest }) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [userType, setUserType] = useState<string>("");
  const [organization, setOrganization] = useState<string>("");
  const [userRole, setUserRole] = useState<string>("");
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [isValidEmail, setIsValidEmail] = useState<boolean>(true);

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const [registerAdmin, { isLoading: adminLoading }] =
    useRegisterAdminMutation();

  const { data } = useListOrganizationsQuery();

  const handleSubmit = async () => {
    try {
      if (name === "") {
        toast.error("Enter a name please");
        return;
      } else if (!isValidEmail) {
        toast.error("Enter a valid Email Address");
        return;
      }
      const body = {
        name,
        email,
        userType,
        organization,
        hasAcceptedTerms: true,
        user: "super-admin",
        role: userRole,
      };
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
    } catch (error: unknown) {
      if (error && typeof error === "object" && "data" in error) {
        const errorData = error as { data: { message: string } };
        toast.error(errorData.data.message);
      } else {
        toast.error("An error occurred");
      }
    }
  };

  useEffect(() => {
    if (data && "data" in data) {
      setOrganizations(data.data as Organization[]);
    }
  }, [data]);

  const handleEmail = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    const isValid = emailRegex.test(value);
    setIsValidEmail(isValid);
    setEmail(value);
  };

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
        <div className="w-full px-3 my-4">
          <label className="block font-bold mb-2">User Role</label>
          <select
            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block md:w-[100%] w-full md:py-3 py-3 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
            onChange={(e) => setUserRole(e.target.value)}
            defaultValue=""
          >
            <option value="">Choose type</option>
            <option value="admin" className="text-black">
              Admin
            </option>
            <option value="user" className="text-black">
              User
            </option>
          </select>
        </div>
        <div className="w-full px-3 my-4">
          <label className="block font-bold mb-2">User Type</label>
          <select
            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block md:w-[100%] w-full md:py-3 py-3 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
            onChange={(e) => setUserType(e.target.value)}
            defaultValue=""
          >
            <option value="">Choose type</option>
            <option value="organization" className="text-black">
              Organization
            </option>
            <option value="non-organization" className="text-black">
              Non-Organization
            </option>
          </select>
        </div>
        {userType === "organization" && (
          <div className="w-full px-3 my-4">
            <label className="block font-bold mb-2">Organization</label>
            <select
              className="bg-gray-50 border border-gray-300 text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block md:w-[100%] w-full md:py-3 py-3 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
              onChange={(e) => setOrganization(e.target.value)}
              defaultValue=""
            >
              <option value="">Choose an organization</option>
              {organizations.map((org) => (
                <option key={org._id} value={org._id} className="text-black">
                  {org.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      <div className="flex justify-end px-4">
        <button
          type="button"
          className=" bg-white border-[1px] border-red w-[30%] rounded-md text-red mx-2"
          onClick={() => setAddModal(false)}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="bg-violet flex justify-center text-white py-2 px-4 w-[30%] rounded-md hover:bg-blue-700"
        >
          {isLoading || adminLoading ? (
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

export default AddUserForm;


