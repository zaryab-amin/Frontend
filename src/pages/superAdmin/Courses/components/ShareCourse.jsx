import React, { useEffect, useRef, useState } from "react";
import CreatableSelect from "react-select/creatable";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { Modal } from "antd";
import { AiOutlineClose } from "react-icons/ai";

import { InboxOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";
import Papa from "papaparse";
import * as FileSaver from "file-saver";
import AddUser from "../../../Home/components/AddUser";
import { useGetClientUsersQuery } from "../../../../features/users/getUsersApiSlice";
import { useShareCourseMutation } from "../../../../features/courses/postCourses";
import ShareModal from "../../../Home/components/ShareModal";
const { Dragger } = Upload;

const ShareCourse = ({ setShareModel, courseId, ...rest }) => {
  const [user, setUser] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [buttonStatus, setButtonStatus] = useState("user");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const navigate = useNavigate();

  const { data, refetch } = useGetClientUsersQuery();

  const [shareCourse, { isLoading }] = useShareCourseMutation();

  useEffect(() => {
    if (data !== undefined) {
      let users = [];
      const userData = data?.data?.map((user) => {
        users.push({
          label: user?.name,
          value: user?.email,
        });
      });
      setUser(users);
    }
  }, [data]);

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
                label: data.name,
                value: data.email,
              };
            });

          console.log(userData);
          onSuccess();
          setSelectedUsers(userData);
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

  const handleShareCourse = async () => {
    if (selectedUsers.length === 0) {
      toast.error("Kindly Select Users to send invite");
      return false;
    }
    const body = {
      courseId,
      emails: selectedUsers,
    };
    console.log(body);
    try {
      const userData = await shareCourse(body).unwrap();
      console.log(userData);
      toast.success(userData.message);
      setShowConfirmModal(false);
      setShareModel(false);
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };

  const handleChange = (value) => {
    console.log(value);
    setSelectedUsers(value);
  };

  const handleCreateOption = (inputValue) => {
    setShowModal(true);
  };

  const handleConfirmInvite = () => {
    console.log("clicked");
    setShowConfirmModal(true);
  };

  const downloadTemplate = async () => {
    try {
      const response = await fetch("/invite.csv");
      const blob = await response.blob();

      FileSaver.saveAs(blob, "invite.csv");
    } catch (error) {
      console.error("Error downloading invite:", error);
    }
  };

  return (
    <div className=" py-[1%]">
      <div className="flex flex-row justify-end">
        <AiOutlineClose
          className="w-[20px] h-[20px] mr-5 text-black cursor-pointer"
          onClick={() => {
            setShareModel(false);
          }}
        />
      </div>

      <p className="w-[80%] text-justify mt-7 mb-3 font-bold text-[18px]">
        Share this Course
      </p>
      <div className="flex flex-wrap flex-row justify-start my-[3%]">
        <button
          className={`w-[25%] sm:w-[40%] md:w-[20%] xl:w-[18%] text-menu py-2 px-3 rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "user"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } md:mx-[0.5%] mx-[2%] text-[15px] font-medium`}
          onClick={() => {
            setButtonStatus("user");
            setSelectedUsers([]);
          }}
        >
          Select Users
        </button>
        <button
          className={`w-[32%] sm:w-[40%] md:w-[20%] xl:w-[18%] text-menu py-2 px-3 rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "bulkUser"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } md:mx-[0.5%] mx-[2%] font-medium`}
          onClick={() => {
            setButtonStatus("bulkUser");
            setSelectedUsers([]);
          }}
        >
          Upload Excel
        </button>
      </div>
      {buttonStatus === "user" ? (
        <CreatableSelect
          isMulti
          onChange={handleChange}
          onCreateOption={handleCreateOption}
          options={user}
          placeholder="Select or create users for exam"
        />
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
              className={`w-[32%] sm:w-[40%] md:w-[20%] xl:w-[24%]  py-2 px-3 rounded-lg hover:bg-violet hover:text-white bg-violet text-white md:mx-[0.5%] mx-[2%] font-medium`}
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
        </>
      )}

      <div className="flex flex-row justify-center w-[100%] mt-6  ">
        <button
          className={`${
            selectedUsers.length !== 0
              ? "bg-violet rounded-lg"
              : "bg-activeToggleButton"
          } w-[100%] p-2 rounded-md  text-white flex justify-center`}
          onClick={handleConfirmInvite}
          disabled={selectedUsers.length === 0}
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
            "Send Invite"
          )}
        </button>
      </div>
      <Modal title="" open={showModal} closable={false} footer={null}>
        <AddUser
          setAddModal={setShowModal}
          selectedUsers={selectedUsers}
          setSelectedUsers={setSelectedUsers}
          refetch={refetch}
        />
      </Modal>
      <Modal title="" open={showConfirmModal} closable={false} footer={null}>
        <ShareModal
          setShowConfirmModal={setShowConfirmModal}
          handleShare={handleShareCourse}
          isLoading={isLoading}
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
    </div>
  );
};

export default ShareCourse;
