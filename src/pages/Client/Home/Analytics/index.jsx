import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Center,
  Divider,
  Group,
  Image,
  Loader,
  Modal,
  SimpleGrid,
  Text,
} from "@mantine/core";
import { IconArrowNarrowRight, IconArrowRight, IconArrowUpRight, IconCheck, IconFileText, IconPlayerPlay } from "@tabler/icons-react";
import Quiz from "../../../../assets/quizImage.png";
import Course from "../../../../assets/courseImage.png";
import Certificate from "../../../../assets/certificateImage.png";
import CoursesTable from "./components/CourseTable";
import UserProgress from "./components/UserProgress";
import CourseCards from "../../../../components/Cards/CourseCards";
import { API_URL } from "../../../../config";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { useState } from "react";
import CompnayProfile from "../../../../assets/CompanyProfile.png";
import OdinCoverPage from "../../../../assets/OdinCoverPage.png";
import AlaraCoverPage from "../../../../assets/AlaraCoverPage.png";
import PdfIcon from "../../../../assets/assets/pdf.png"

import { useDisclosure } from "@mantine/hooks";

export default function Dashboard() {
  const navigate = useNavigate();

  const [tab, setTab] = useState("all");
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const { data: userStats, isFetching: isUserStatsFetching } = useQuery({
    queryKey: ["get-user-stats"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/stats/user-stats`);
        return res?.data;
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const { data: inProgressCourses, isFetching: isInProgressCoursesFetching } = useQuery({
    queryKey: ["get-inprogress-courses", tab],
    queryFn: async () => {
      try {
        let courseFilter = tab;
        const res = await api.get(
          `${API_URL}/purchase/in-progress?limit=3&courseFilter=${courseFilter}`
        );
        return res?.data?.data || [];
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const { data: coursesData = [], isFetching: isCoursesFetching } = useQuery({
    queryKey: ["get-all-courses-dashboard"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/course`);
        return res?.data?.data || [];
      } catch (error) {
        console.error("Error fetching courses:", error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  const { data: allDemos = [] } = useQuery({
    queryKey: ["all-demos-for-modal"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/demo`);
      return res.data.demos || [];
    },
    staleTime: 5 * 60 * 1000,
  });

  const handleOpenModal = (course) => {
    setSelectedCourse(course);
    open();
  };

const currentCourseDemos = selectedCourse
  ? allDemos
      .filter((demo) => {
      if (!demo.document?.url) return false;

      const title = demo.title?.toLowerCase() || "";
      const hasAlara = title.includes("alara");
      const hasOdin = title.includes("odin");

      const isAlaraCourse = selectedCourse.courseName?.toLowerCase().includes("alara");
      const isOdinCourse = selectedCourse.courseName?.toLowerCase().includes("odin");

      if (isAlaraCourse) {
        return hasAlara || (
          !hasOdin && (
            title.includes("Company Profile") ||
            title.includes("Company One Pager")
          )
        );
      }

      if (isOdinCourse) {
        return hasOdin;
      }

      return false;
    })
  : [];
    console.log(allDemos, "<<<===")
const handleOpenCompanyProfile = () => {
  const companyProfile = allDemos.find(demo => 
    demo.title?.toLowerCase().includes("company profile")
  );
  if (companyProfile?.document?.url) {
    window.open(companyProfile.document.url, "_blank");
  } else {
    alert("Company Profile not found");
  }
};

const handleOpenOnePager = () => {
  const onePager = allDemos.find(demo => 
    demo.title?.toLowerCase().includes("one pager") || 
    demo.title?.toLowerCase().includes("company one pager")
  );
  if (onePager?.document?.url) {
    window.open(onePager.document.url, "_blank");
  } else {
    alert("One Pager not found");
  }
};

const handleOpenProductdeck = () => {
  const productDeck = allDemos.find(demo => 
    demo.title?.toLowerCase().includes("product deck")
  );
  if (productDeck?.document?.url) {
    window.open(productDeck.document.url, "_blank");
  } else {
    alert("Product Deck not found");
  }
};

  const handleWatchDemo = (id) => {
    close();
    navigate(`/course/${id}/module?status=purchased`);
  };

  const navigateToCourseDetail = (id) => {
    navigate(`/course/${id}/module?status=purchased`);
  };

  console.log(currentCourseDemos, ",,,")

  return (
    <div className="w-full rounded-lg bg-[#111315] p-5">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="col-span-1 xl:col-span-12">
          {isUserStatsFetching ? (
            <Center style={{ height: "100%", backgroundColor: "#1a1a1a" }}>
              <Loader color="white" />
            </Center>
          ) : (
            <>
              {/* ================== 3 CARDS GRID ================== */}
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 w-full">
                {/* CARD 1 - Company Profile */}
                <div className="col-span-2 relative flex flex-col p-8 rounded-[32px] bg-[#111214] border border-white/5 shadow-[inset_0_0_40px_rgba(255,255,255,0.04)] hover:shadow-[0_0_50px_rgba(255,255,255,0.06)] transition duration-300">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h2 className="text-white text-xl font-semibold mb-3">Company Profile</h2>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Executive-Level Overview Showcasing Alara’s Mission, Vision, Leadership Team,
                        And Core Achievements. Positions The Company As A Trusted AI Transformation Partner.
                      </p>
                      <button className="mt-8 flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition"
                      onClick={handleOpenCompanyProfile}>
                        View <IconArrowNarrowRight size={16} />
                      </button>
                    </div>
                    <img
                      src={CompnayProfile}
                      className="w-[300px] rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
                      alt="Company Profile"
                    />
                  </div>
                </div>

                {/* CARD 2 - One Pager */}
                <div className="col-span-1 relative flex flex-col p-8 rounded-[32px] bg-[#111214] border border-white/5 shadow-[inset_0_0_40px_rgba(255,255,255,0.04)] hover:shadow-[0_0_50px_rgba(255,255,255,0.06)] transition duration-300">
                  <h2 className="text-white text-xl font-semibold mb-3">One Pager</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Concise Executive Summary Designed For Quick Decision-Making.
                  </p>
                  <button
                    onClick={handleOpenOnePager}
                    className="mt-8 flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition"
                  >
                    View <IconArrowNarrowRight size={16} />
                  </button>

                </div>

                {/* CARD 3 - Product Deck */}
                <div className="col-span-1 relative flex flex-col p-8 rounded-[32px] bg-[#111214] border border-white/5 shadow-[inset_0_0_40px_rgba(255,255,255,0.04)] hover:shadow-[0_0_50px_rgba(255,255,255,0.06)] transition duration-300">
                  <h2 className="text-white text-xl font-semibold mb-3">Product Deck</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Comprehensive Presentation Detailing The Complete AI Agent Platform.
                  </p>
                  <button className="mt-8 flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition"
                  onClick={handleOpenProductdeck}>
                    View <IconArrowNarrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Our Products Section */}
              <div className="w-full mt-10">
                <Text className="text-white text-lg font-semibold mb-6">
                  Our Products - Innovations that Resell
                </Text>

                {isCoursesFetching ? (
                  <Center h={300}>
                    <Loader color="cyan" size="lg" />
                  </Center>
                ) : coursesData.length > 0 ? (
                  coursesData.map((course) => (
                    <div
                      key={course._id}
                      className="w-full mb-8 bg-gradient-to-b from-[#121416] to-[#1A1F1F] border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row gap-6 shadow-[0_0_40px_rgba(255,255,255,0.03)]"
                    >
                      <div className="flex-shrink-0 w-full md:w-[500px] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                        <img
                          src={course.courseImage || course.courseName === "Navigating The Alara Portal" ? AlaraCoverPage : OdinCoverPage}
                          alt={course.courseName}
                          className="w-full h-[260px] md:h-[300px] object-cover"
                        />
                      </div>

                      <div className="flex flex-col flex-1 text-white">
                        {/* <h2 className="text-2xl font-semibold mb-3">{course.courseName}</h2> */}
                          <h2 className="text-2xl font-semibold mb-3">
                          {course.courseName === "Navigating The Alara Portal" ? "Alara" : course.courseName === "Mastering ODIN" ? "ODIN" : course.courseName}
                          </h2>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                          {course.courseName === "Navigating The Alara Portal" ? "Unlock real operational intelligence across your enterprise. Alara orchestrates, governs, and optimizes entire fleets of AI agents — from creation to deployment to real-time performance control — ensuring every workflow remains compliant, coordinated, and continuously improving" : "ODIN empowers businesses with advanced AI-driven sentiment analysis, topic discovery, and trend forecasting to make smarter decisions."}
                        </p>

                        <button
                          onClick={() => handleOpenModal(course)}
                          className="mt-auto w-fit flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition-all duration-300 hover:shadow-lg hover:scale-105"
                        >
                          View <IconArrowNarrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <Center py={50}>
                    <Text color="dimmed">No products available</Text>
                  </Center>
                )}
              </div>

              {/* All Products Grid */}
              <div className="w-full mt-10">
                <Text className="text-white text-lg font-semibold mb-6">All Products</Text>

                {isCoursesFetching ? (
                  <Center h={400}>
                    <Loader color="cyan" size="lg" />
                  </Center>
                ) : coursesData.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {coursesData.map((course) => (
                      <div
                        key={course._id}
                        className="rounded-[32px] bg-[#111214] border border-white/5 p-6 shadow-[inset_0_0_40px_rgba(255,255,255,0.04)] hover:shadow-[0_0_50px_rgba(255,255,255,0.06)] transition duration-300 flex flex-col group cursor-pointer"
                      >
                        <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-[0_5px_20px_rgba(0,0,0,0.3)] mb-4">
                          <img
                            src={course.courseImage || course.courseName === "Navigating The Alara Portal" ? AlaraCoverPage : OdinCoverPage}
                            alt={course.courseName}
                            className="w-full h-[180px] object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        <h2 className="text-white text-xl font-semibold mb-2 line-clamp-2">
                          {course.courseName === "Navigating The Alara Portal" ? "Alara" : course.courseName === "Mastering ODIN" ? "ODIN" : course.courseName}
                        </h2>

                        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                          {/* {course.description.replace(/<[^>]*>/g, "").slice(0, 130) + "..."} */}
                          {course.courseName === "Navigating The Alara Portal" ? 
                          "Unlock real operational intelligence across your enterprise. Alara orchestrates, governs, and optimizes entire fleets of AI agents — from creation to deployment to real-time performance control — ensuring every workflow remains compliant, coordinated, and continuously improving" 
                          : "ODIN empowers businesses with advanced AI-driven sentiment analysis, topic discovery, and trend forecasting to make smarter decisions."}
                        </p>

                        <button
                          onClick={() => navigateToCourseDetail(course._id)}
                          className="mt-auto flex w-fit items-center gap-2 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition hover:scale-105 hover:shadow-lg"
                        >
                          View <IconArrowNarrowRight size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Center py={60}>
                    <Text color="dimmed" size="lg">
                      No products available at the moment.
                    </Text>
                  </Center>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <Modal
  opened={opened}
  onClose={close}
  size="1400px"
  padding={0}
  radius="3xl"
  centered
  withCloseButton={false}
  overlayProps={{ backgroundOpacity: 0.9, blur: 20 }}
  styles={{
    content: { height: '95vh', maxHeight: '650px', overflow: 'hidden' },
    body: { height: '100%', padding: 0 }
  }}
>
  {selectedCourse ? (
    <div className="bg-gradient-to-br from-[#121416] to-[#1A1F1F] text-white h-full flex flex-col lg:flex-row relative">

      <div className="relative w-full lg:w-[40%] flex flex-col justify-end">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 lg:left-10 lg:translate-x-0 w-full max-w-[340px] lg:max-w-[460px] z-10">
          <img
            src={selectedCourse.courseImage || selectedCourse.courseName === "Navigating The Alara Portal" ? AlaraCoverPage : OdinCoverPage}
            alt="ODIN"
            className="w-full drop-shadow-2xl rounded-3xl border border-white/8"
          />
        </div>

        <div className="relative z-20 px-8 py-8 space-y-6">
          <h1 className="text-2xl lg:text-3xl font-black tracking-tight leading-none">
            {selectedCourse.courseName === "Navigating The Alara Portal" ? "Alara" : selectedCourse.courseName === "Mastering ODIN" ? "ODIN" : selectedCourse.courseName}
          </h1>
          <Text className="text-gray-300 text-base leading-relaxed max-w-md opacity-90">
            {selectedCourse.courseName === "Navigating The Alara Portal" ? 
            "Unlock real operational intelligence across your enterprise. Alara orchestrates, governs, and optimizes entire fleets of AI agents — from creation to deployment to real-time performance control — ensuring every workflow remains compliant, coordinated, and continuously improving" 
            : "ODIN empowers businesses with advanced AI-driven sentiment analysis, topic discovery, and trend forecasting to make smarter decisions."}
          </Text>
          <button
  className="mt-8 flex items-center gap-2 px-6 py-2 rounded-full bg-[#2E3233] hover:bg-[#2E3233] text-white text-sm transition"
  onClick={() => handleWatchDemo(selectedCourse._id)}
>
  Go To Course <IconArrowUpRight size={16} />
</button>

        </div>
      </div>

      {/* RIGHT SIDE – DOCUMENTS (FINAL PERFECT VERSION) */}
      <div className="w-full lg:w-[60%] bg-[#0a0c0f] p-6 lg:p-10 overflow-hidden">
        <div className="h-full flex flex-col">

          {/* Titles */}
          <div className="grid grid-cols-2 mb-6">
            <Text className="text-xs font-black text-gray-600 tracking-widest uppercase">GENERAL DOCUMENTS</Text>
          </div>

<div className="w-full grid grid-cols-2 gap-4">
  {currentCourseDemos.map((elem, i) => (
    <Group
      key={i}
      onClick={() => window.open(elem.document.url, "_blank")}
      className="hover:bg-white/10 rounded-2xl px-5 py-4 cursor-pointer transition-all group"
    >
      <img src={PdfIcon} alt="pdf icon" />

      <div className="ml-4 flex-1 min-w-0">
        <Text className="font-bold text-sm text-white truncate">
          {elem.title}
        </Text>
      </div>

      <IconArrowRight
        size={20}
        className="text-gray-600 group-hover:text-cyan-400 transition flex-shrink-0"
      />
    </Group>
  ))}
</div>

        </div>
      </div>

      {/* Close Button */}
      <Button
        variant="subtle"
        onClick={close}
        className="absolute top-6 right-8 text-gray-400 hover:text-white text-4xl z-50"
      >
        ×
      </Button>

    </div>
  ) : (
    <Center h={600}><Loader color="cyan" size="xl" /></Center>
  )}
</Modal>

    </div>
  );
}