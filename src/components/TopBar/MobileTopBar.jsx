import { Avatar, Dropdown, Menu } from "antd";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Logo from "../../assets/assets/psLogo.svg";
import { logOut, selectCurrentUser } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { AiOutlineLogout, AiOutlineMenu } from "react-icons/ai";
import Sidebar from "../Sidebar";
import { ImBook } from "react-icons/im";
import { MdQuiz } from "react-icons/md";
import { AiOutlineUser } from "react-icons/ai";
import { IoMdGitPullRequest } from "react-icons/io";
import MobileSidebar from "../Sidebar/MobileSideBar";

const MobileTopBar = ({ sidebarData, ...rest }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = useSelector(selectCurrentUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    dispatch(logOut());
    navigate("/");
  };

  const activityFlag = useRef(false);
  let timer;

  // useEffect(() => {
  //   const timeoutDuration = 30 * 60 * 1000;
  //   const handleActivity = () => {
  //     activityFlag.current = true;
  //     clearTimeout(timer);
  //     timer = setTimeout(() => {
  //       if (!activityFlag.current) {
  //         dispatch(logOut());
  //         navigate("/");
  //       }
  //     }, timeoutDuration);
  //   };

  //   const resetActivityFlag = () => {
  //     activityFlag.current = false;
  //   };

  //   window.addEventListener("mousemove", handleActivity);
  //   window.addEventListener("keypress", handleActivity);
  //   window.addEventListener("mousedown", handleActivity);
  //   window.addEventListener("touchstart", handleActivity);
  //   window.addEventListener("scroll", handleActivity);
  //   window.addEventListener("resize", handleActivity);

  //   window.addEventListener("mousemove", resetActivityFlag);
  //   window.addEventListener("keypress", resetActivityFlag);
  //   window.addEventListener("mousedown", resetActivityFlag);
  //   window.addEventListener("touchstart", resetActivityFlag);
  //   window.addEventListener("scroll", resetActivityFlag);
  //   window.addEventListener("resize", resetActivityFlag);

  //   return () => {
  //     clearTimeout(timer);
  //     window.removeEventListener("mousemove", handleActivity);
  //     window.removeEventListener("keypress", handleActivity);
  //     window.removeEventListener("mousedown", handleActivity);
  //     window.removeEventListener("touchstart", handleActivity);
  //     window.removeEventListener("scroll", handleActivity);
  //     window.removeEventListener("resize", handleActivity);

  //     window.removeEventListener("mousemove", resetActivityFlag);
  //     window.removeEventListener("keypress", resetActivityFlag);
  //     window.removeEventListener("mousedown", resetActivityFlag);
  //     window.removeEventListener("touchstart", resetActivityFlag);
  //     window.removeEventListener("scroll", resetActivityFlag);
  //     window.removeEventListener("resize", resetActivityFlag);
  //   };
  // }, [dispatch, navigate, timer]);

  const menu = (
    <Menu>
      <Menu.Item key="1" onClick={handleLogout}>
        <div className="flex">
          <p>Logout</p>
        </div>
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="relative">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black opacity-50 transition-opacity duration-300"
          onClick={handleSidebarToggle}
        />
      )}

      <div
        className={`flex flex-row justify-between flex-wrap md:px-[2%] px-[5%] md:py-[1%] py-[3%] bg-inputBg ${
          sidebarOpen ? "overflow-hidden" : ""
        } transition-all duration-300`}
      >
        <div className="flex items-center justify-center my-2">
          <button
            className="text-2xl text-gray"
            onClick={handleSidebarToggle}
            aria-label="Open Sidebar"
          >
            <AiOutlineMenu className="text-heading" />
          </button>
        </div>

        <Dropdown overlay={menu} trigger={["click"]}>
          <Avatar
            style={{
              backgroundColor: "#6C45F6",
              color: "#FFFFFF",
              cursor: "pointer",
            }}
            size="large"
          >
            {user?.name[0]}
          </Avatar>
        </Dropdown>

        {sidebarOpen && (
          <MobileSidebar
            open={sidebarOpen}
            sidebarData={sidebarData}
            onClose={handleSidebarToggle}
          />
        )}
      </div>
    </div>
  );
};

export default MobileTopBar;
