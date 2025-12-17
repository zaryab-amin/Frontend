import {
  Box,
  Center,
  Button,
  Flex,
  Group,
  Loader,
  Notification,
  Pagination,
  Select,
  Text,
} from "@mantine/core";
import {
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconPlus,
  IconX,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import QuizCards from "./components/QuizCards";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import MarketPlaceQuiz from "../MarketPlaceQuiz";
import { useAcademyStore } from "../../../store/useStore";
import AdminQuizPage from "../../Admin/Quizzes";
import styles from "./style.module.css"
import CreateQuiz from "../../Admin/Quizzes/components/CreateQuizModal";
import { useDisclosure } from "@mantine/hooks";

const QuizPage = () => {
  const [searchParams] = useSearchParams();
  const [showNotification, setShowNotification] = useState(false);
  const [notificationData, setNotificationData] = useState({
    message: "",
    type: "success",
  });

  const { user } = useAcademyStore();

  const isAdmin = user?.role === "admin" || user?.role === "super-admin";
  
  const status = searchParams.get("status");
  const type = searchParams.get("type");
  const purchaseId = searchParams.get("purchaseId");
  const [quizType, setQuizType] = useState("premium");
  const quizTypeMapping = {
    premium: "Premium Quizzes",
    attempted: "Attempted Quizzes",
    invited: "Invited Quizzes",
    purchased: "Purchased Quizzes",
    marketPlace: "Marketplace Quizzes",
    adminQuizzes: "Admin Quizzes",
    published: "Published Quizzes",
    draft: "Draft Quizzes"
  };

  const {
    data: quizzesData = [],
    isFetching: isQuizzesFetching,
    refetch,
  } = useQuery({
    queryKey: [quizType],
    queryFn: async () => {
      try {
        let data;

        switch (quizType) {
          case "premium": {
            // Fetch Premium Quizzes
            const premiumRes = await api.get(`${API_URL}/quiz/premium_quiz/`);
            console.log("Premium quiz response ------->", premiumRes?.data);
            data = premiumRes?.data?.data || [];
            break;
          }

          case "invited": {
            // Fetch Invited Quizzes
            const invitedRes = await api.get(`${API_URL}/invites/`);
            console.log(
              "Invited quiz raw response --------->",
              invitedRes?.data?.data
            );

            data = invitedRes?.data?.data || [];

            console.log("Data before filtering:", data);

            // Filter out entries where quiz is null and then map the remaining items
            data = data
              .filter((item) => {
                console.log("Item before filtering:", item);
                return item.quiz !== null; // Exclude items where quiz is null
              })
              .map((item) => {
                const quiz = item.quiz || {};
                const invitedBy = item.invitedBy || {};

                return {
                  title: quiz?.name || "Unknown Quiz",
                  description: quiz?.name
                    ? `Quiz on ${quiz?.name} created by ${
                        invitedBy?.name || "Unknown"
                      }`
                    : "No quiz data available",
                  attempts: quiz?.attemptsOfQuiz || 0,
                  questions: quiz?.questions ? quiz?.questions.length : 0,
                  points: 0,
                  invitedBy: invitedBy?.name || "Unknown",
                  quizId: quiz?.quizId,
                };
              });

            console.log(
              "Data after filtering and mapping --------->",
              data.length,
              data
            );
            break;
          }

          case "attempted": {
            // Fetch Attempted Quizzes
            const attemptedRes = await api.get(`${API_URL}/report/`);
            console.log(
              "Attempted quiz response --------->",
              attemptedRes?.data
            );
            data = attemptedRes?.data?.data || [];

            data = data.map((item) => ({
              _id: item._id,
              name: item.name,
              description: item?.description,
              questions: item.questions,
              score: item?.report?.score,
              totalScore: item?.report?.totalScore,
              scorePercentage:
                (item?.report?.score / item?.report?.totalScore || 0) / 100,
              result: item?.report?.result,
              timeTaken: item?.report?.timeTaken,
              icon: item.icon,
              reportId: item?.report?._id,
              attempts: item?.attemptsOfQuiz || 0,
              quizId: item?.quizId,
              quizPrice: item?.quizPrice,
            }));

            break;
          }

          case "purchased": {
            // Fetch Purchased Quizzes
            const purchasedRes = await api.get(`${API_URL}/purchase-quiz`);
            console.log(
              "Purchased quiz response --------->",
              purchasedRes?.data
            );
            data = purchasedRes?.data?.data || [];
            break;
          }
          case "published": {
            const response = await api.get(`${API_URL}/quiz/quiz_by_user/`);
            const quizData = response?.data?.data || [];
            
            data = quizData
              .filter((quiz) => quiz.isPublished)
            break;
          }
          case "draft": {
            const response = await api.get(`${API_URL}/quiz/quiz_by_user/`);
            const quizData = response?.data?.data || [];

            data = quizData
              .filter((quiz) => !quiz.isPublished)
            break;
          }
          default:
            data = [];
        }

        return data;
      } catch (error) {
        console.error(`Error fetching ${quizType} quizzes:`, error);
        return []; // Return an empty array in case of error
      }
    },
    refetchOnWindowFocus: false,
  });

  const [
    openedCreateQuizModal,
    { close: closeCreateQuizModal, open: openCreateQuizModal },
  ] = useDisclosure(false);

  const [activePage, setActivePage] = useState(1);
  const quizzesPerPage = 6; // Define how many courses per page
  const totalPages = Math.ceil(quizzesData?.length / quizzesPerPage);

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const navigate = useNavigate();

  // Safely access the quizzes data for the current page
  const currentPageData = quizzesData.slice(
    (activePage - 1) * quizzesPerPage,
    activePage * quizzesPerPage
  );

  const handleExam = (quiz, purchaseId) => {
    console.log(quiz);
    if (quizType === "premium") {
      // Logic for premium quizzes
      console.log("Handling premium exam for quiz:", quiz.title);
    } else if (quizType === "attempted") {
      // Logic for attempted quizzes
      console.log("Handling attempted exam for quiz:", quiz.title);
      navigate(`/exam-result/${quiz?.reportId}`);
    } else if (quizType === "invited") {
      // Logic for invited quizzes
      console.log("Handling invited exam for quiz:", quiz);
      navigate(`exam/${quiz?._id}`);
    } else if (quizType === "purchased") {
      console.log("Handling purchased exam for quiz:", quiz.title);
      navigate(`exam/${quiz?._id}?purchaseId=${purchaseId}`);
    }
  };

  console.log(quizzesData, "=====>>>> quizzes", currentPageData);

  const verifyPayment = async (body) => {
    const response = await api.put(
      `${API_URL}/purchase-quiz/verify-payment`,
      body
    );
    return response.data;
  };

  const {
    mutate: verifyPaymentMutation,
    // isLoading,
    // isSuccess,
    // isError,
    // error,
  } = useMutation(verifyPayment, {
    onSuccess: (data) => {
      console.log("Payment verification successful:", data);
      refetch();
      showNotification({
        title: "Payment Verified",
        message: "Your payment has been verified successfully!",
        color: "green",
      });
    },
    onError: (error) => {
      console.error("Error verifying payment:", error);
      showNotification({
        title: "Payment Verification Failed",
        message: "There was an issue verifying your payment. Please try again.",
        color: "red",
      });
    },
  });

  useEffect(() => {
    if (status && type && purchaseId) {
      setQuizType(type);

      if (status === "success") {
        try {
          // You might want to verify the purchase status with your backend here
          verifyPaymentMutation({ purchaseId });

          setNotificationData({
            message:
              "Quiz purchased successfully! You can now access it in your purchased quizzes.",
            type: "success",
          });
        } catch (error) {
          console.error("Error verifying purchase:", error);
          setNotificationData({
            message:
              "There was an issue verifying your purchase. Please contact support.",
            type: "error",
          });
        }
      } else if (status === "cancelled") {
        try {
          verifyPaymentMutation({ purchaseId });

          setNotificationData({
            message: "Quiz purchase was cancelled. You can try again later.",
            type: "error",
          });
        } catch (error) {
          console.error("Error cancelling purchase:", error);
        }
      }

      setShowNotification(true);

      // Clear the URL parameters after handling
      const newUrl = window.location.pathname;
      window.history.replaceState({}, "", newUrl);
    }
  }, [status, type, purchaseId]);

  return (
    <Box>
      <Flex mt={30} align={"center"} justify={"space-between"} p={"md"}
  className="bg-[#1A1A1B] rounded-2xl shadow-md border border-[#2a2a2b] gap-4"
      >
        <Flex align={"center"} gap={10}>

          <Text className="text-white text-[14px] lg:text-[22px] font-semibold w-full">
            {quizType === "adminQuizzes" ? "All Quizzes" : quizTypeMapping[quizType]}
          </Text>
        </Flex>
        <Flex gap={"md"} align={"center"} >
          <Select
          rightSection={<IconChevronDown size={16} color="#d1d5db" />}
          className="h-12"
          classNames={{
            input:
              "h-full text-sm text-white font-semibold w-full sm:w-auto md:min-w-[200px] bg-black border border-[#4b4b4b] focus:border-[#427A8A] focus:outline-none",
            dropdown: "mt-1 text-sm pb-2 box-border",
            item: "text-sm px-2 py-2 hover:bg-[#333333]",
          }}
          
          withinPortal={false}
          data={[
            { value: "premium", label: "Premium Quizzes" },
            { value: "attempted", label: "Attempted Quizzes" },
            // { value: "invited", label: "Invited Quizzes" },
            { value: "purchased", label: "Purchased Quizzes" },
            { value: "marketPlace", label: "MarketPlace Quizzes" },
            ...(isAdmin ? [{ value: "adminQuizzes", label: "My Quizzes" }] : []),
            ...(isAdmin ? [{ value: "published", label: "Published Quizzes" }] : []),
            ...(isAdmin ? [{ value: "draft", label: "Draft Quizzes" }] : []),
          ]}
          value={quizType}
          onChange={setQuizType}
        />
        {isAdmin && (
        <Box className="flex flex-col lg:flex-row justify-end space-y-4 lg:space-y-0">
        <Box className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-2">
          <Button
            onClick={openCreateQuizModal}
            leftSection={<IconPlus size={18} />}
            h={45}
          >
            Create Quiz
          </Button>
        </Box>
      </Box>
      )}
        </Flex>
      </Flex>
      
      <Box my={20} className="my-4 space-y-6">
        {isQuizzesFetching ? (
          <Center style={{ height: "100%" }}>
            <Loader />
          </Center>
          ) : (
                <>
                  {quizType === "marketPlace" ? (
                    <MarketPlaceQuiz />
                  ) : quizType === "adminQuizzes" ? (
                    <AdminQuizPage />
                  ) : (
                    <>
                      {quizzesData?.length > 0 ? (
              <>
                                  
                {currentPageData.map((data, index) => {
                  return (
                    <>
                      {data.hasPurchased !== undefined ? (
                        <QuizCards
                          purchased={true}
                          quizType={quizType}
                          key={index}
                          quizId={data?.quiz?._id}
                          title={data?.quiz?.name}
                          description={data?.quiz?.description}
                          attempts={data?.quiz?.attemptsOfQuiz}
                          points={data?.quiz?.questions?.length}
                          questions={data?.quiz?.questions}
                          price={data?.quiz?.quizPrice}
                          image={data?.quiz?.quizImage}
                          handleExam={() => handleExam(data?.quiz, data?._id)}
                        />
                      ) : (
                        <QuizCards
                          purchased={false}
                          quizType={quizType}
                          key={index}
                          quizId={data._id}
                          title={data?.name}
                          description={data?.description}
                          attempts={data?.attempts || data?.attemptsOfQuiz}
                          points={data?.questions?.length}
                          questions={data?.questions}
                          price={data?.quizPrice}
                          image={data?.quizImage}
                          handleExam={() => handleExam(data)}
                        />
                      )}
                    </>
                  );
                })}
                <Group
                  position="apart"
                  mt="md"
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center">
                    <Text size="sm" ml="xs" className="text-gray-300">
                      Page
                    </Text>
                    <Select
                      value={activePage.toString()}
                      allowDeselect={false}
                      onChange={(value) => handlePageChange(Number(value))}
                      data={Array.from({ length: totalPages }, (_, index) => ({
                        value: (index + 1).toString(),
                        label: (index + 1).toString(),
                      }))}
                      className="w-[60px]"
                        styles={{
                        input: {
                          backgroundColor: "#1A1A1B",
                          color: "#fff",
                          border: "1px solid #4b4b4b",
                          "&[data-active]": {
                            backgroundColor: "red",
                            color: "white",
                          },
                        },
                        dropdown: {
                          backgroundColor: "#1A1A1B",
                          border: "1px solid #4b4b4b",
                        },
                        option: {
                          color: "#fff",
                          "&[data-hovered]": {
                            backgroundColor: "#333333",
                          },
                          "&[data-checked]": {
                            backgroundColor: "#427A8A",
                            color: "#fff",
                          },
                        },
                      }}
                    />
                    <Text size="sm" ml="xs" className="text-gray-300">
                      of {totalPages}
                    </Text>
                  </div>
                  <Pagination
                    total={totalPages}
                    page={activePage}
                    onChange={handlePageChange}
                    withEdges
                    className="flex justify-center items-center"
                    radius="md"
                    nextIcon={IconChevronRight}
                    previousIcon={IconChevronLeft}
                    firstIcon={IconChevronsLeft}
                    lastIcon={IconChevronsRight}
                  />
                </Group>
              </>
            ) : (
              <Text
                mt={10}
                c={"white"}
                fw={500}
                size="18px"
                className="text-center"
              >
                No {quizTypeMapping[quizType]?.toLowerCase()} found
              </Text>
            )}
          </>
        )}
                </>
              )}
            </Box>
      {showNotification && (
  <Notification
    icon={
      notificationData.type === "success" ? (
        <IconCheck size="1.1rem" />
      ) : (
        <IconX size="1.1rem" />
      )
    }
    color={notificationData.type === "success" ? "teal" : "red"}
    title={notificationData.type === "success" ? "Success" : "Notice"}
    onClose={() => setShowNotification(false)}
    mt="md"
    styles={{
      root: {
        backgroundColor: "#1A1A1B", // dark bg
        color: "#fff",             // white text
        border: "1px solid #4b4b4b",  // subtle border
        borderRadius:"12px"
      },
      title: {
        color: "#fff",
      },
      description: {
        color: "#ccc",
      },
      closeButton: {
        color: "#fff",
        "&:hover": { backgroundColor: "#333" },
      },
    }}
  >
    {notificationData.message}
  </Notification>
)}

      <CreateQuiz
              opened={openedCreateQuizModal}
              onClose={closeCreateQuizModal}
            />
    </Box>
  );
};

export default QuizPage;
