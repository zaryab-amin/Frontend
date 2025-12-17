import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { logOut } from "../../features/auth/authSlice";
import Logo from "../../assets/assets/PAWhiteLogo.svg";
import back from "../../assets/assets/background2.svg";

const NotFound = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    localStorage.clear();
    dispatch(logOut());
  }, []);
  return (
    <div className="w-screen h-screen bg-[#131313]">
      <div className="mx-[3%] py-[2%]">
        <img src={Logo} />
      </div>
      <div className="flex flex-col justify-center items-center">
        <img src={back} />
        <p className="font-poppins font-bold text-white text-[66px]">Oops!</p>
        <p className="font-poppins font-normal text-offWhite text-[22px]">
          It’s look like you lost in space.
        </p>
        <a href="/" className="text-white bg-violet py-2 px-3 rounded-md mt-3">
          Go back to home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
