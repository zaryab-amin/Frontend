import { Avatar, Drawer, Menu, Switch } from "antd";
import React, { useState } from "react";
import { BiArrowBack, BiMenu } from "react-icons/bi";
import { CiMenuKebab } from "react-icons/ci";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectCurrentUser } from "../../features/auth/authSlice";

const MobileQuizTopBar = ({
  setTemplateModal,
  quizName,
  setShowSIdebar,
  onChange,
  handleScreenshotTime,
  handleAttempt,
  ...rest
}) => {
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const handleOpenDrawer = () => {
    setDrawerVisible(true);
  };

  const handleCloseDrawer = () => {
    setDrawerVisible(false);
  };

  const handlePublish = () => {
    setTemplateModal(true);
  };

  const handleBack = () => {
    setShowSIdebar(true);
    navigate("/home");
  };

  return (
    <div className="relative flex flex-row justify-between flex-wrap px-[2%] py-[1%] bg-inputBg">
      <div className="flex flex-row w-[40%]">
        <BiArrowBack className="sm:w-[10%] h-[70%]" cursor="pointer" onClick={handleBack} />
        <p className="font-bold sm:text-[18px] mx-4">{quizName}</p>
      </div>
      <div className="flex flex-row w-[30%] justify-end">
        <button
          className="border-[1px] font-poppins font-semibold border-violet bg-violet text-white text-[16px] rounded-md w-[100%] mx-[5%] my-2 py-1 transition-all duration-300 hover:bg-purple-600 hover:border-purple-600 hover:text-gray-100 transform hover:scale-105"
          onClick={handlePublish}
        >
          Publish
        </button>
        <CiMenuKebab
          className="sm:w-[40%] h-[100%]"
          onClick={handleOpenDrawer}
        />
        <Drawer
          title="Settings"
          placement="right"
          closable={true}
          onClose={handleCloseDrawer}
          visible={drawerVisible}
          className="text-center"
        >
          <div className="w-full  py-[2%]">
            <div className="px-[5%]  pb-[5%] border-slate-300 py-[2%]">
              <div className="flex flex-row justify-between my-[3%]">
                <p className="font-poppins text-heading">Tab Switching</p>
                <Switch defaultChecked onChange={onChange} />
              </div>
              <div className="flex flex-row justify-between my-[5%]">
                <p className="font-poppins text-heading mt-3">
                  Screenshot Timer
                </p>
                <div className="relative w-[50%]">
                  <select
                    className="appearance-none bg-white h-[44px] border-[1px] border-lightGray text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full py-3 pr-8 pl-2 mr-[10%] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    onChange={(e) => handleScreenshotTime(e)}
                  >
                    <option selected>Choose time </option>
                    <option value="1" className="text-heading">
                      1 min
                    </option>
                    <option value="3" className="text-heading">
                      3 min
                    </option>
                    <option value="5" className="text-heading">
                      5 min
                    </option>
                    <option value="10" className="text-heading">
                      10 min
                    </option>
                  </select>

                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      class="bi bi-chevron-down"
                      viewBox="0 0 16 16"
                    >
                      {" "}
                      <path
                        fill-rule="evenodd"
                        d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                      />{" "}
                    </svg>
                  </div>
                </div>
              </div>
              <div className="flex flex-row justify-between my-[5%]">
                <p className="font-poppins text-heading mt-2">
                  Number of attempts{" "}
                </p>
                <div className="relative ">
                  <select
                    className="appearance-none bg-white h-[44px] border-[1px] border-lightGray text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full py-3 pr-8 pl-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    onChange={(e) => handleAttempt(e)}
                  >
                    <option selected>Choose attempts </option>
                    <option value="1" className="text-heading">
                      1{" "}
                    </option>
                    <option value="3" className="text-heading">
                      3{" "}
                    </option>
                    <option value="5" className="text-heading">
                      5{" "}
                    </option>
                    <option value="10" className="text-heading">
                      10{" "}
                    </option>
                  </select>

                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      class="bi bi-chevron-down"
                      viewBox="0 0 16 16"
                    >
                      {" "}
                      <path
                        fill-rule="evenodd"
                        d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                      />{" "}
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Drawer>
      </div>
    </div>
  );
};

export default MobileQuizTopBar;
