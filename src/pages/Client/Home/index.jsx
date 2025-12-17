import React, { useEffect, useState } from "react";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import { useSelector } from "react-redux";
import QuizCard from "./components/QuizCard";
import { useNavigate } from "react-router-dom";
import Spinner from "../../../components/Others/Spinner";
import { useGetPremiumQuizzesQuery } from "../../../features/quizes/getPublishQuizByUser";
import { Modal } from "antd";
import PaymentQuizModal from "./components/PaymentModal";
import { useGetPurchasedQuizzesQuery } from "../../../features/quizes/purchaseQuizApiSlice";
import SubscribedQuizCard from "./components/SubscribedQuizCard";
import Empty from "../../../assets/assets/empty-box.png";
import { useGetQuizInvitesByUserQuery } from "../../../features/quizes/quizApiSlice";
import InvitedQuizCard from "./components/InviteQuiz";

const ClientHome = () => {
  const [quizes, setQuizes] = useState([]);
  const [subscribedQuizes, setSubscribedQuizes] = useState([]);

  const [buttonStatus, setButtonStatus] = useState("all");
  const [paymentModel, setPaymentModel] = useState(false);
  const [quizId, setQuizId] = useState(null);

  console.log("buttonStatus---------->", buttonStatus);

  const navigate = useNavigate();

  const user = useSelector(selectCurrentUser);

  const {
    data: userQuizes,
    isSuccess,
    isError,
    error,
  } = useGetPremiumQuizzesQuery();

  const { data: purchaseQuizes } = useGetPurchasedQuizzesQuery();

  const { data: quizInvites } = useGetQuizInvitesByUserQuery();

  useEffect(() => {
    if (userQuizes) {
      console.log("premium quizzes-------------------->", userQuizes);
      setQuizes(userQuizes.data);
    }
  }, [userQuizes]);

  useEffect(() => {
    if (purchaseQuizes) {
      console.log(
        "purchaseQuizes quizzes-------------------->",
        purchaseQuizes.data
      );
      setSubscribedQuizes(purchaseQuizes.data);
    }
  }, [purchaseQuizes]);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const result = date.toDateString();
    return result;
  };

  const handleClick = (id) => {
    setQuizId(id);
    setPaymentModel(true);
    // navigate(`/exam/${id}`);
  };

  const handleExamClick = (id) => {
    navigate(`/exam/${id}`);
  };

  return (
    <div className="w-full bg-inputBg h-full">
      {user ? (
        <>
          <div className="w-full overflow-hidden md:pl-[3%] pl-[5%] pr-[10%] ">
            <div className="flex flex-col justify-between pt-[5%] pb-[2%] w-full">
              <h2 className="text-black md:text-[18px] text-[15px] font-medium leading-7 tracking-wider font-poppins">
                Hi {user.name},
              </h2>
              <p className="font-bold font-poppins md:text-[30px] text-[22px] my-[1%]">
                Welcome Back !
              </p>
            </div>
            <div className="border-t-[1px] w-full md:my-[1%] my-[5%] border-lightGray" />
            <div className="flex flex-wrap flex-row justify-start">
              <button
                className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
                  buttonStatus === "all"
                    ? "bg-violet text-white"
                    : "bg-toggleButton text-cardText"
                } mr-[0.5%] font-medium`}
                onClick={() => setButtonStatus("all")}
              >
                All Quizzes
              </button>
              <button
                className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
                  buttonStatus === "subscribed"
                    ? "bg-violet text-white"
                    : "bg-toggleButton text-cardText"
                } mx-[0.5%] font-medium`}
                onClick={() => setButtonStatus("subscribed")}
              >
                Subscribed Quizzes
              </button>
              <button
                className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
                  buttonStatus === "invitation"
                    ? "bg-violet text-white"
                    : "bg-toggleButton text-cardText"
                } mx-[0.5%] font-medium`}
                onClick={() => setButtonStatus("invitation")}
              >
                Invited Quiz
              </button>
            </div>
            <div>
              {isSuccess ? (
                <>
                  {buttonStatus === "all" ? (
                    <>
                      {quizes.length > 0 ? (
                        <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                          {quizes.map((quiz) => (
                            <QuizCard
                              quizes={quiz}
                              formatDate={formatDate}
                              handleClick={handleClick}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="flex justify-center">
                          <img src={Empty} />
                        </div>
                      )}
                    </>
                  ) : buttonStatus === "invitation" ? (
                    <>
                      <InvitedQuizCard
                        formatDate={formatDate}
                        handleClick={handleExamClick}
                      />
                    </>
                  ) : (
                    <>
                      {subscribedQuizes.length > 0 ? (
                        <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                          {subscribedQuizes.map((quiz) => (
                            <SubscribedQuizCard
                              quizes={quiz.quizId}
                              formatDate={formatDate}
                              handleClick={handleExamClick}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="flex justify-center">
                          <img src={Empty} />
                        </div>
                      )}
                    </>
                  )}
                </>
              ) : (
                <Spinner />
              )}
            </div>
          </div>
        </>
      ) : null}
      <Modal
        title=""
        open={paymentModel}
        destroyOnClose={true}
        closable={false}
        footer={null}
        className="bg-input custom-modal"
      >
        <PaymentQuizModal quizId={quizId} setPaymentModel={setPaymentModel} />
      </Modal>
    </div>
  );
};

export default ClientHome;
