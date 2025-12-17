import React, { useState } from "react";
import loginpic from "../../assets/assets/newLogin.png";
import Logo from "../../assets/assets/psLogo.svg";
import { ToastContainer, toast } from "react-toastify";
import TermsAndPrivacy from "./TermsAndPrivacyPolicy";
import { Modal } from "antd";
import ButtonLoader from "../../components/Others/ButtonLoader";
import ReCAPTCHA from "react-google-recaptcha";
import { loadStripe } from "@stripe/stripe-js";
import { useNavigate, useParams } from "react-router-dom";
import { useCreateSubscriptionMutation } from "../../features/subscription/subsriptionAPISlice";

const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise = loadStripe(stripeKey);

const RegisterOrganization = () => {
  const [formBody, setFormBody] = useState({});
  const [recaptchaValue, setRecaptchaValue] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { pid } = useParams();

  const siteKey = import.meta.env.VITE_SITE_KEY;

  const [createSubscription, { isLoading }] = useCreateSubscriptionMutation();

  const navigate = useNavigate();

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  const handleTermAndCondition = (event) => {
    setIsChecked(event.target.checked);
  };

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    const isValidEmail = emailRegex.test(value);
    if (name === "email") {
      setFormBody((prevFormBody) => ({
        ...prevFormBody,
        [name]: value,
        isValidEmail,
      }));
    } else {
      setFormBody((prevFormBody) => ({
        ...prevFormBody,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const stripe = await stripePromise;
    if (!recaptchaValue) {
      toast.error("Please complete the reCAPTCHA before submitting.");
      return;
    }
    const {
      name,
      email,
      isValidEmail,
      phoneNumber,
      address,
      city,
      country,
      numberOfUsers,
    } = formBody;

    const body = {
      name: name,
      email: email,
      phoneNumber,
      address,
      city,
      country,
      numberOfUsers,
      pid: pid,
      hasAcceptedTerms: isChecked,
      recaptchaValue: recaptchaValue,
    };

    if (!isValidEmail) {
      toast.error("Please enter a valid Email Address.");
      return;
    }

    if (!isChecked) {
      toast.error("Please accept the Terms and Privacy Policy.");
      return;
    }
    console.log("body------------->", body);
    try {
      const resp = await createSubscription(body).unwrap();
      console.log("resp data: " + resp);

      const { sessionId } = resp;
      console.log(sessionId);
      if (sessionId) {
        const result = await stripe.redirectToCheckout({
          sessionId,
        });

        if (result.error) {
          console.log(result.error.message);
        }
      } else {
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };

  return (
    <div className="flex flex-row sm:flex-col md:flex-col lg:flex-row xl:flex-row flex-wrap h-screen  ">
      <div className="w-[100%] h-[100vh] flex flex-row sm:flex-col md:flex-col lg:flex-row xl:flex-row justify-between ">
        <div className="w-[45%] lg:w-[80%] xl:w-[45%]  flex sm:hidden md:hidden lg:flex xl:flex">
          <img
            src={loginpic}
            className="w-[100%] h-screen"
            loading="lazy"
            alt="login pic"
          />
        </div>
        <div className="w-[55%] sm:w-full md:w-full lg:w-[55%] xl:w-[55%] !bg-[var(--primaryBlue)] h-[100vh] md:pt-[3%] pt-[5%] md:px-[1%] px-[2%]">
          <div className="w-full flex justify-center">
            <img
              src={Logo}
              className="w-[200px] sm:w-[120px] md:w-[150px] lg:w-[150px] xl:w-[200px] md:ml-0 ml-4"
              loading="lazy"
              alt="Logo"
            />
          </div>
          <div className="flex flex-col justify-center item-center text-left pt-[3%]  ">
            <div className="flex flex-col justify-center items-center">
              <p className="font-extrabold  text-[25px] sm:text-[15px] md:text-[20px] lg:text-[25px] xl:text-[30px] font-poppins">
                Create Organization Account to wAI
              </p>
              <p className="text-left mt-3 text-activeToggleButton  text-[16px] sm:text-[14px] md:text-[14px] lg:text-[14px] xl:text-[16px]  font-normal">
                Start managing your Quizzes and Lectures
              </p>
            </div>
          </div>
          <div className="w-full mb-[5%] my-[2%] flex flex-col justify-center items-center">
            <form onSubmit={handleSubmit} className="w-[85%]">
              <div className="flex flex-col md:flex-row md:justify-between flex-wrap items-center justify-center my-[2%] ">
                <div className="sm:w-full lg:w-[45%] xl:w-[45%] text-left my-3">
                  <div class="relative flex flex-col">
                    <label>Name</label>
                    <input
                      name="name"
                      className={`w-full h-12 bg-inputBg border-1 border-lightGray focus:border-lightGray rounded-md p-4 `}
                      placeholder="Name"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="sm:w-full lg:w-[45%] xl:w-[45%] text-left my-3">
                  <div class="relative flex flex-col">
                    <label>Email</label>
                    <input
                      name="email"
                      type="email"
                      className={`w-full h-12 bg-inputBg border-1 border-lightGray focus:border-lightGray rounded-md p-4 ${
                        formBody.isValidEmail === false ? "border-red-500" : ""
                      }`}
                      placeholder="Email"
                      onChange={handleChange}
                      required
                    />
                    {formBody.isValidEmail === false && (
                      <p className="text-red text-sm mt-1">
                        Please enter a valid email address.
                      </p>
                    )}
                  </div>
                </div>
                <div className="sm:w-full lg:w-[45%] xl:w-[45%] text-left my-3">
                  <div class="relative flex flex-col">
                    <label>Phone Number</label>
                    <input
                      name="phoneNumber"
                      className={`w-full h-12 bg-inputBg border-1 border-lightGray focus:border-lightGray rounded-md p-4 `}
                      placeholder="Phone Number"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="sm:w-full lg:w-[45%] xl:w-[45%] text-left my-3">
                  <div class="relative flex flex-col">
                    <label>Address</label>
                    <input
                      name="address"
                      className={`w-full h-12 bg-inputBg border-1 border-lightGray focus:border-lightGray rounded-md p-4 `}
                      placeholder="Address"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="sm:w-full lg:w-[45%] xl:w-[45%] text-left my-3">
                  <div class="relative flex flex-col">
                    <label>City</label>
                    <input
                      name="city"
                      className={`w-full h-12 bg-inputBg border-1 border-lightGray focus:border-lightGray rounded-md p-4 `}
                      placeholder="City"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="sm:w-full lg:w-[45%] xl:w-[45%] text-left my-3">
                  <div class="relative flex flex-col">
                    <label>Country</label>
                    <input
                      name="country"
                      className={`w-full h-12 bg-inputBg border-1 border-lightGray focus:border-lightGray rounded-md p-4 `}
                      placeholder="Country"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="w-full text-left my-3">
                  <div class="relative flex flex-col">
                    <label>Number of Users</label>
                    <input
                      name="numberOfUsers"
                      type="number"
                      className={`w-full h-12 bg-inputBg border-1 border-lightGray focus:border-lightGray rounded-md p-4 `}
                      defaultValue={0}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-row justify-center my-[2%]">
                <ReCAPTCHA sitekey={siteKey} onChange={handleRecaptchaChange} />
              </div>
              <div className="flex flex-row justify-between sm:px-0 lg:px-[6%]">
                <div className="flex flex-col">
                  <label className="sm:text-[12px] lg:text-[16px]">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={handleTermAndCondition}
                      name="remember"
                    />{" "}
                    I agree to all the{" "}
                    <a href="#" className="text-violet  ">
                      Terms
                    </a>{" "}
                    and{" "}
                    <a
                      href="#"
                      className="text-violet"
                      onClick={() => setIsModalOpen(true)}
                    >
                      Privacy policy
                    </a>
                  </label>
                </div>
              </div>
              <div className="w-full  flex flex-row justify-between my-[2%] lg:px-[6%]">
                <button
                  className="sm:w-[100%] lg:w-[80%] xl:w-full h-[52px] bg-violet py-[3%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ButtonLoader />
                  ) : (
                    <p className="text-[20px]  font-poppins font-semibold">
                      Create account
                    </p>
                  )}
                </button>
              </div>
            </form>
            <div className="sm:w-[85%] lg:w-full flex flex-row  lg:justify-center">
              <p className="sm:text-[13px] lg:text-[16px]">
                Have an account?{" "}
                <span
                  className=" text-violet cursor-pointer"
                  onClick={() => navigate("/")}
                >
                  Log in
                </span>
              </p>
            </div>
            <div className="flex flex-row justify-center">
              <p className="mt-[2%] text-charcoal lg:tracking-widest sm:text-[11px] lg:text-[15px]">
                Privacy Policy &emsp; | &emsp; Contact Us &emsp; | &emsp; Terms
                & Conditions
              </p>
            </div>
          </div>
        </div>
      </div>
      <Modal title="" open={isModalOpen} footer={null} closable={false}>
        <TermsAndPrivacy
          setIsChecked={setIsChecked}
          setIsModalOpen={setIsModalOpen}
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

export default RegisterOrganization;
