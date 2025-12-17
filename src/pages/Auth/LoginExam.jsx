import React, { useState, useRef, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../features/auth/authSlice";
import { useLoginMutation } from "../../features/auth/authApiSlice";
import Logo from "../../assets/assets/psLogo.svg";
import loginpic from "../../assets/assets/login.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ButtonLoader from "../../components/Others/ButtonLoader";

const LoginExam = () => {
  const [formBody, setFormBody] = useState({});

  const navigate = useNavigate();

  const { id } = useParams();

  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();

  const userData = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (userData) {
      navigate(`/exam/${id}`);
    }
  }, []);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setFormBody((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const { password, email } = formBody;
      if (password.length < 6) {
        toast.error("Passwords should be at least 6 characters");
        return false;
      }
      const body = {
        email: email,
        password: password,
      };

      const userData = await login(body).unwrap();
      toast.success(userData.message);
      dispatch(setCredentials({ ...userData }));
      navigate(`/exam/${id}`);
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  const google = () => {
    window.open(
      `https://quiz-app-server-tawny.vercel.app/auth/google`,
      "_self"
    );
  };
  return (
    <div className="flex flex-row flex-wrap ">
      <div className="w-[100%] flex flex-row justify-between ">
        <div className="w-[49%] !bg-[var(--primaryBlue)] h-full pt-[3%] px-[1%]">
          <img src={Logo} className="w-[250px]" />
          <div className="flex flex-col justify-center text-center pt-[10%] px-[20%]">
            <p className="font-bold text-[40px]">Login</p>
            <div className="w-full my-[5%]">
              <form onSubmit={handleSubmit}>
                <div className="flex flex-row items-center justify-between my-[5%]">
                  <div className="w-[100%] text-left">
                    <input
                      name="email"
                      type="email"
                      placeholder="Email"
                      className="w-full border-2 border-gray focus:border-gray rounded-md p-[3%]"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="flex flex-row items-center justify-between my-[5%]">
                  <div className="w-[100%] text-left">
                    <input
                      name="password"
                      type="password"
                      placeholder="Password"
                      className="w-full border-2 border-gray  focus:border-gray rounded-md p-[3%]"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-row justify-between my-[10%]">
                  <button
                    className="w-[100%] bg-violet py-[3%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
                    type="submit"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <ButtonLoader />
                    ) : (
                      <p className="text-[20px] font-medium">Login</p>
                    )}
                  </button>
                </div>
              </form>

              <div className="flex flex-row justify-between my-[5%]">
                <div className=" border-t-[1px] border-gray w-[29%] mt-[10%]" />
                <p className="mt-[6%] text-[22px] text-gray ">Or login with</p>
                <div className=" border-t-[1px] border-gray w-[29%] mt-[10%]" />
              </div>
              <div className="flex flex-col justify-between">
                <button
                  className="w-[100%] bg-white border-2 border-gray rounded-md py-[2%] my-3 text-black "
                  onClick={google}
                >
                  <div className="flex flex-row md:ml-[35%] ml-[30%] ">
                    <FcGoogle className="md:w-[7%] w-[8%] h-[3%] md:mt-1 mt-[1.5%] mx-2" />
                    <p className="font-medium md:text-[20px] text-[17px]">
                      Google
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[50%]">
          <img
            src={loginpic}
            className="pt-[1%] pl-[10%] pr-[3%] w-[100%] h-[99%]"
          />
        </div>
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
    </div>
  );
};

export default LoginExam;
