import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  useAddBulkUsersMutation,
  useRegisterUserMutation,
} from "../../../features/auth/authApiSlice";
import {
  useGetAllOrganizationsQuery,
  useListOrganizationsQuery,
} from "../../../features/organization/organizationAPISlice";
import ButtonLoader from "../../../components/Others/ButtonLoader";
import { InboxOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";
import Papa from "papaparse";
import * as FileSaver from "file-saver";
import Dragger from "antd/es/upload/Dragger";

const AddUser = ({
  setAddModal,
  selectedUsers,
  setSelectedUsers,
  refetch,
  ...rest
}) => {
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [userType, setUserType] = useState(null);
  const [organization, setOrganization] = useState(null);
  const [buttonStatus, setButtonStatus] = useState("user");
  const [organizations, setOrganizations] = useState([]);
  const [excelUser, setExcelUser] = useState([]);

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const [addBulkUsers, { isLoading: addBulkUsersLoadign }] =
    useAddBulkUsersMutation();

  const { data } = useListOrganizationsQuery();

  const handleSubmit = async () => {
    try {
      const body = {
        name,
        email,
        userType,
        hasAcceptedTerms: true,
        role: "user",
        user: "admin",
      };
      console.log(body);
      const resp = await registerUser(body).unwrap();
      console.log("🚀 ~ handleSubmit ~ resp:", resp);
      toast.success(resp.message);
      setName("");
      setEmail("");
      setUserType("default");
      setOrganization("");
      refetch();
      setAddModal(false);
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };

  useEffect(() => {
    if (data) {
      console.log("organization-------------->", data);
      setOrganizations(data.data);
    }
  }, [data]);

  const downloadTemplate = async () => {
    try {
      const response = await fetch("/invite.csv");
      const blob = await response.blob();

      FileSaver.saveAs(blob, "addUsers.csv");
    } catch (error) {
      console.error("Error downloading invite:", error);
    }
  };

  const uploadFile = async (options) => {
    const { onSuccess, onError, file, onProgress } = options;

    try {
      const data = await file.arrayBuffer();
      const text = new TextDecoder().decode(data);

      Papa.parse(text, {
        header: true,
        complete: (result) => {
          const jsonData = result.data;

          console.log(JSON.stringify(jsonData));

          const userData = jsonData
            .filter((data) => data.name !== "")
            .map((data) => {
              console.log(data);
              return {
                name: data.name,
                email: data.email,
                hasAcceptedTerms: true,
              };
            });

          console.log(userData);
          onSuccess();
          setExcelUser(userData);
        },
        error: (error) => {
          console.error(error);
          onError(error);
        },
      });
    } catch (error) {
      console.error(error);
      onError(error);
    }
  };

  const handleAddBulkUsers = async () => {
    if (setExcelUser.length === 0) {
      toast.error("Kindly Select Users to send invite");
      return false;
    }
    const body = {
      users: excelUser,
    };
    console.log(body);
    try {
      const userData = await addBulkUsers(body).unwrap();
      console.log(userData);
      toast.success(userData.message);
      // setShowConfirmModal(false);
      // setShareModel(false);
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };
  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-4">Add User</h2>
      <div className="flex flex-wrap flex-row justify-start">
        <button
          className={`w-[25%] sm:w-[45%] md:w-[20%] xl:w-[22%] text-menu py-2 px-3 rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "user"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } md:mx-[0.5%] mx-[2%] text-[15px] font-medium`}
          onClick={() => setButtonStatus("user")}
        >
          Single User
        </button>
        <button
          className={`w-[32%] sm:w-[37%] md:w-[17%] xl:w-[18%] text-menu py-2 px-3 rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "bulkUser"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } md:mx-[0.5%] mx-[2%] font-medium`}
          onClick={() => setButtonStatus("bulkUser")}
        >
          Bulk User
        </button>
      </div>
      {buttonStatus === "user" ? (
        <>
          <div className="flex flex-col flex-wrap my-4">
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
              <label className="block font-bold mb-2">User Type</label>
              <select
                className="bg-gray-50 border border-gray-300 text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block md:w-[100%] w-full md:py-3 py-3 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                onChange={(e) => setUserType(e.target.value)}
                defaultValue="default"
                value={userType}
              >
                <option value="default" disabled>
                  Choose type
                </option>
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
                >
                  <option selected>Choose an organization</option>
                  {organizations.map((organization) => (
                    <option value={organization._id} className="text-black">
                      {organization.name}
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
              <p className="text-[16px]  font-poppins font-semibold">Cancel</p>
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-violet flex justify-center text-white py-2 px-4 w-[30%] rounded-md hover:bg-blue-700"
            >
              {isLoading ? (
                <ButtonLoader />
              ) : (
                <p className="text-[16px]  font-poppins font-semibold">
                  Add User
                </p>
              )}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="my-[3%]">
            <p className="my-[1%]">
              1. <b>Download Template:</b> Obtain the provided CSV template for
              bulk user invites.
              <br /> 2. <b>Update User Information:</b> Open the CSV file, input
              user details (name, email), and save changes. <br />
              3. <b>Upload and Invite:</b> Upload the updated CSV, and initiate
              invitations for the bulk users.
            </p>
            <button
              className={`w-[32%] sm:w-[50%] md:w-[30%] xl:w-[25%]  py-2 px-3 rounded-lg hover:bg-violet hover:text-white bg-violet text-white md:mx-[0.5%] mx-[2%] font-medium`}
              onClick={downloadTemplate}
            >
              Download Excel
            </button>
          </div>
          <Dragger
            accept=".csv"
            multiple={false}
            customRequest={uploadFile}
            maxCount={1}
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag file to this area to upload
            </p>
            <p className="ant-upload-hint">
              Support for a single or bulk upload. Strictly prohibited from
              uploading company data or other banned files.
            </p>
          </Dragger>
          <div className="flex justify-end mt-[3%]">
            <button
              type="button"
              className=" bg-white border-[1px] border-red w-[30%] rounded-md text-red mx-2"
              onClick={() => setAddModal(false)}
            >
              <p className="text-[16px]  font-poppins font-semibold">Cancel</p>
            </button>
            <button
              type="button"
              onClick={handleAddBulkUsers}
              className="bg-violet text-white py-2 px-4 w-[30%] rounded-md hover:bg-blue-700"
            >
              {isLoading ? (
                <ButtonLoader />
              ) : (
                <p className="text-[16px]  font-poppins font-semibold">
                  Submit
                </p>
              )}
            </button>
          </div>
        </>
      )}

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

export default AddUser;
