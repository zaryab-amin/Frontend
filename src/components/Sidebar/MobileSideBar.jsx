import React, { useState } from "react";
import SearchBar from "../Others/Searchbar";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Logo from "../../assets/assets/psLogo.svg";

const MobileSidebar = ({ sidebarData, onClose }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleNavigate = (link, index) => {
    setSelectedIndex(index);
    navigate(link.path);
    onClose();
  };

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-[70%] md:w-[15%] bg-white border-r-[1px] border-r-lightGray py-[5%] sm:py-[4%] md:py-[2%]  md:px-[1%] px-[5%] overflow-y-auto transition-transform duration-300 ease-in-out transform translate-x-0 md:translate-x-full">
      <div className="flex justify-end items-center ">
        <button
          className="text-2xl text-gray"
          onClick={onClose}
          aria-label="Close Sidebar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div className="flex  my-6">
        <img src={Logo} className="md:w-[138px] w-[150px] " />
      </div>
      <div className="my-[23%] px-[2%]">
        {sidebarData.map((link, index) => (
          <NavItem
            key={index}
            index={index}
            link={link}
            selectedIndex={selectedIndex}
            icon={link.icon}
            handleNavigate={handleNavigate}
          >
            {link.label}
          </NavItem>
        ))}
      </div>
    </div>
  );
};

const NavItem = ({
  index,
  selectedIndex,
  variant,
  icon,
  link,
  handleNavigate,
  children,
  ...rest
}) => {
  const isMobileSize = window.innerWidth <= 768; // Adjust the breakpoint as per your requirement

  return (
    <a
      href="#"
      className="shadow-none decoration-0"
      onClick={() => handleNavigate(link, index)}
    >
      <div
        className={`flex flex-row md:py-3 py-1 my-2 rounded-md justify-left items-center text-center ${
          selectedIndex === index
            ? "bg-violet text-white"
            : "bg-white text-menu"
        } hover:bg-violet hover:text-white active:bg-violet transition-colors duration-300`}
      >
        <div className="flex flex-row w-full justify-start">
          <div className="pl-[10%] h-[30px] flex justify-center items-center">
            {selectedIndex === index ? link.activeIcon : icon}
          </div>
          <p className="px-[2%]  font-medium mt-1">{children}</p>
        </div>
      </div>
    </a>
  );
};

export default MobileSidebar;
