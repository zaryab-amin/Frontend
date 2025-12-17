import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import { useSelector } from "react-redux";
import QuizScorecard from "../../Quiz/Analytics/components/QuizScorecard";
import {
  useGetCourseRangeQuery,
  useGetCourseReportsQuery,
  useGetCourseStatsQuery,
  useGetCourseStatusQuery,
} from "../../../features/analytics/analyticsApiSlice";
import CoursePieChart from "./components/CoursePieChart";
import CourseBarChart from "./components/CourseBarCHart";
import { Progress } from "antd";
import { usePostCertificateMutation } from "../../../features/certificate/createCertifcate";

const CourseAnalytics = () => {
  const { courseId } = useParams();
  const [stats, setStats] = useState({});
  const [status, setStatus] = useState({});
  const [range, setRange] = useState([]);
  const [reports, setReports] = useState([]);
  const [buttonStatus, setButtonStatus] = useState("stats");
  const [searchText, setSearchText] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const navigate = useNavigate();

  const user = useSelector(selectCurrentUser);

  const { data, isLoading, isSuccess, isError, error } =
    useGetCourseStatsQuery(courseId);

  const { data: statusData } = useGetCourseStatusQuery(courseId);

  const { data: rangeData } = useGetCourseRangeQuery(courseId);

  const { data: reportData } = useGetCourseReportsQuery(courseId);

  const [postCertificate] = usePostCertificateMutation();

  useEffect(() => {
    if (data) {
      console.log(data);
      setStats(data);
    }
  }, [data]);

  useEffect(() => {
    if (statusData) {
      console.log(statusData);
      setStatus(statusData);
    }
  }, [statusData]);

  useEffect(() => {
    if (rangeData) {
      console.log(rangeData);
      setRange(rangeData);
    }
  }, [rangeData]);

  useEffect(() => {
    if (reportData) {
      console.log(reportData);
      setReports(reportData);
    }
  }, [reportData]);

  const divStyleAttempts = {
    backgroundColor: "#0F6FDE",
    height: "230px",
  };

  const attemptsIcon = (
    <svg
      width="61"
      height="69"
      viewBox="0 0 61 69"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M4.45647 0H55.5426C56.7256 0.00146495 57.8596 0.472039 58.6961 1.30851C59.5326 2.14498 60.0032 3.27906 60.0046 4.46201V47.4656C60.0002 48.6471 59.5286 49.779 58.6926 50.6139C57.8566 51.4489 56.7242 51.9192 55.5426 51.9221H34.6387V51.8335C34.6387 51.0861 34.6387 50.3554 34.6055 49.1319H56.1184C56.2802 49.1319 56.4405 49.1 56.5899 49.0379C56.7394 48.9757 56.8751 48.8847 56.9893 48.77C57.1035 48.6553 57.194 48.5192 57.2554 48.3694C57.3168 48.2197 57.3481 48.0593 57.3473 47.8974V10.773H2.83443V47.8974C2.83334 48.002 2.84637 48.1063 2.87318 48.2074C2.80612 48.4961 2.77085 48.7913 2.768 49.0876C2.75284 49.883 2.9155 50.6717 3.24409 51.3962C3.30054 51.5302 3.36717 51.6598 3.44339 51.7837C2.4694 51.5523 1.60101 51.0013 0.976857 50.2186C0.352706 49.4359 0.00878366 48.4666 0 47.4656L0 4.46201C0.00146105 3.28002 0.471274 2.14678 1.30655 1.31046C2.14183 0.474148 3.27449 0.00292845 4.45647 0ZM14.8807 38.2371C15.1346 38.2197 15.3893 38.2545 15.6291 38.3395C15.869 38.4244 16.0888 38.5577 16.2751 38.731C16.4614 38.9043 16.6101 39.114 16.7121 39.3471C16.8141 39.5801 16.8673 39.8317 16.8682 40.0861V51.9442H18.0695V46.1259C18.0695 43.7731 21.7786 43.8451 21.7786 46.2588V52.0715H21.834H23.1349V47.4324C23.1349 45.0796 26.844 45.1516 26.844 47.5597V51.8556H28.1505V48.5839C28.1505 46.2311 31.8596 46.303 31.8596 48.7112C31.8596 51.4238 32.0146 54.6236 31.915 57.3307C31.8098 60.3036 31.1953 63.6528 29.0418 65.524C27.9197 66.5094 26.5925 67.2328 25.1562 67.6416C23.7199 68.0505 22.2106 68.1346 20.7378 67.8879C15.6336 67.0796 14.3438 63.9518 11.9135 60.0987L5.74082 50.3222C5.35884 49.4309 5.40866 48.8275 5.79065 48.4399C7.45145 47.377 10.0976 49.6357 13.0539 52.83H13.1591V39.9588C13.1605 39.5026 13.3424 39.0655 13.6649 38.743C13.9875 38.4204 14.4246 38.2386 14.8807 38.2371ZM9.5662 22.31C9.31015 21.88 9.22887 21.3681 9.33913 20.8799C9.44938 20.3916 9.74276 19.9643 10.1588 19.686C10.5748 19.4078 11.0817 19.2997 11.5751 19.3842C12.0684 19.4686 12.5105 19.7391 12.8103 20.1399L13.8677 21.3025L16.9734 17.4273C17.3022 17.0279 17.7763 16.7756 18.2912 16.7258C18.8062 16.6759 19.3198 16.8327 19.7192 17.1616C20.1186 17.4905 20.3709 17.9645 20.4208 18.4795C20.4706 18.9944 20.3138 19.5081 19.9849 19.9074L15.2904 25.5486C15.1592 25.7193 15.0023 25.8687 14.8254 25.9915C14.6111 26.1337 14.3708 26.2322 14.1183 26.2814C13.8658 26.3305 13.6061 26.3293 13.3541 26.2779C13.1021 26.2265 12.8627 26.1258 12.6497 25.9816C12.4367 25.8375 12.2542 25.6527 12.1128 25.4379L9.5662 22.2934V22.31ZM48.7887 37.9603C49.3128 37.933 49.8065 37.7056 50.1678 37.325C50.5291 36.9444 50.7306 36.4396 50.7306 35.9148C50.7306 35.3899 50.5291 34.8851 50.1678 34.5045C49.8065 34.1239 49.3128 33.8965 48.7887 33.8692H27.4087C27.1311 33.8548 26.8535 33.897 26.5928 33.9932C26.332 34.0895 26.0936 34.2378 25.892 34.4292C25.6904 34.6206 25.5299 34.851 25.4202 35.1064C25.3105 35.3618 25.2539 35.6368 25.2539 35.9148C25.2539 36.1927 25.3105 36.4677 25.4202 36.7231C25.5299 36.9785 25.6904 37.2089 25.892 37.4003C26.0936 37.5917 26.332 37.74 26.5928 37.8363C26.8535 37.9325 27.1311 37.9747 27.4087 37.9603H48.7887ZM48.7887 23.5667C49.3128 23.5394 49.8065 23.312 50.1678 22.9314C50.5291 22.5508 50.7306 22.046 50.7306 21.5212C50.7306 20.9964 50.5291 20.4916 50.1678 20.1109C49.8065 19.7303 49.3128 19.5029 48.7887 19.4756H27.4087C27.1311 19.4612 26.8535 19.5034 26.5928 19.5997C26.332 19.6959 26.0936 19.8443 25.892 20.0356C25.6904 20.227 25.5299 20.4574 25.4202 20.7128C25.3105 20.9682 25.2539 21.2432 25.2539 21.5212C25.2539 21.7991 25.3105 22.0742 25.4202 22.3296C25.5299 22.5849 25.6904 22.8153 25.892 23.0067C26.0936 23.1981 26.332 23.3464 26.5928 23.4427C26.8535 23.539 27.1311 23.5812 27.4087 23.5667H48.7887ZM9.76549 30.2431H19.9296C20.2981 30.2431 20.6515 30.3895 20.9121 30.6501C21.1727 30.9107 21.3191 31.2641 21.3191 31.6327V40.1968C21.3176 40.5649 21.1708 40.9175 20.9105 41.1778C20.6502 41.4381 20.2977 41.5849 19.9296 41.5864H19.6362V40.0861C19.6468 38.9925 19.2525 37.9335 18.529 37.1133V33.0222H11.155V37.5063C10.6715 38.2329 10.4134 39.0861 10.4132 39.9588V41.5864H9.76549C9.39741 41.5849 9.04483 41.4381 8.78455 41.1778C8.52428 40.9175 8.37741 40.5649 8.37596 40.1968V31.6327C8.37596 31.2641 8.52235 30.9107 8.78294 30.6501C9.04353 30.3895 9.39696 30.2431 9.76549 30.2431ZM51.2965 3.87519C51.7345 3.87519 52.1626 4.00507 52.5268 4.24839C52.8909 4.49171 53.1747 4.83755 53.3423 5.24218C53.5099 5.64681 53.5538 6.09205 53.4684 6.5216C53.3829 6.95115 53.172 7.34572 52.8623 7.65541C52.5526 7.9651 52.1581 8.176 51.7285 8.26144C51.299 8.34688 50.8537 8.30303 50.4491 8.13543C50.0445 7.96783 49.6986 7.684 49.4553 7.31984C49.212 6.95569 49.0821 6.52756 49.0821 6.08959C49.0821 5.5023 49.3154 4.93906 49.7307 4.52378C50.146 4.1085 50.7092 3.87519 51.2965 3.87519ZM36.377 3.87519C36.815 3.87519 37.2431 4.00507 37.6073 4.24839C37.9714 4.49171 38.2552 4.83755 38.4228 5.24218C38.5904 5.64681 38.6343 6.09205 38.5489 6.5216C38.4634 6.95115 38.2525 7.34572 37.9428 7.65541C37.6331 7.9651 37.2386 8.176 36.809 8.26144C36.3795 8.34688 35.9342 8.30303 35.5296 8.13543C35.125 7.96783 34.7791 7.684 34.5358 7.31984C34.2925 6.95569 34.1626 6.52756 34.1626 6.08959C34.1626 5.5023 34.3959 4.93906 34.8112 4.52378C35.2265 4.1085 35.7897 3.87519 36.377 3.87519ZM43.8395 3.87519C44.2775 3.87519 44.7056 4.00507 45.0698 4.24839C45.4339 4.49171 45.7178 4.83755 45.8854 5.24218C46.053 5.64681 46.0968 6.09205 46.0114 6.5216C45.9259 6.95115 45.715 7.34572 45.4053 7.65541C45.0956 7.9651 44.7011 8.176 44.2715 8.26144C43.842 8.34688 43.3967 8.30303 42.9921 8.13543C42.5875 7.96783 42.2416 7.684 41.9983 7.31984C41.755 6.95569 41.6251 6.52756 41.6251 6.08959C41.6251 5.5023 41.8584 4.93906 42.2737 4.52378C42.689 4.1085 43.2522 3.87519 43.8395 3.87519Z"
        fill="white"
      />
    </svg>
  );

  const divStyleAverageScore = {
    backgroundColor: "#374557",
    height: "230px",
  };

  const averageScore = (
    <svg
      width="52"
      height="69"
      viewBox="0 0 52 69"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.51345 0H34.8746C35.3202 0 35.7233 0.192893 36.0013 0.501522L51.0962 15.0244C51.4048 15.321 51.5605 15.7188 51.5605 16.1152L51.5645 59.5999C51.5645 64.2187 47.7532 68.03 43.1344 68.03H8.51345C3.88934 68.03 0.0820312 64.224 0.0820312 59.5999V8.43141C0.0820312 3.80065 3.88402 0 8.51345 0ZM36.7423 5.41297V9.45308C37.0616 13.6635 39.9111 15.2532 43.8621 15.321L47.0335 15.3157L36.7423 5.41297ZM48.5301 18.1798C48.3212 18.2876 48.0844 18.3488 47.833 18.3488L43.8368 18.3421C38.2788 18.253 34.1655 15.4966 33.7226 9.67258L33.7066 9.45308V3.0344H8.51345C5.5389 3.0344 3.11644 5.45687 3.11644 8.43141V33.2507L48.5301 33.2348V18.1798ZM3.11644 36.2546V59.5999C3.11644 62.5691 5.54556 64.9956 8.51345 64.9956H43.1344C46.0823 64.9956 48.5301 62.5478 48.5301 59.5999V36.2705L3.11644 36.2546ZM8.57198 19.0166H12.6001C12.7504 19.0166 12.8502 19.1164 12.8502 19.2667V30.9214C12.8502 31.0704 12.7504 31.1715 12.6001 31.1715H8.57198C8.42032 31.1715 8.31922 31.0704 8.31922 30.9214V19.2667C8.27133 19.1164 8.42032 19.0166 8.57198 19.0166ZM16.1946 14.2328H20.2214C20.373 14.2328 20.4715 14.3313 20.4715 14.4829V30.9214C20.4715 31.0704 20.373 31.1715 20.2214 31.1715H16.1946C16.0456 31.1715 15.9445 31.0704 15.9445 30.9214V14.4829C15.9445 14.3313 16.0456 14.2328 16.1946 14.2328ZM39.0584 24.7581H43.0865C43.2382 24.7581 43.3379 24.8592 43.3379 25.0096V30.8708C43.3379 31.0198 43.2382 31.1183 43.0865 31.1183H39.0584C38.9107 31.1183 38.8123 31.0198 38.8123 30.8708V25.0096C38.8123 24.9085 38.9107 24.7581 39.0584 24.7581ZM23.8158 21.9113H27.844C27.9956 21.9113 28.0941 22.0111 28.0941 22.1614V30.8708C28.0941 31.0198 27.9956 31.1183 27.844 31.1183H23.8158C23.6682 31.1183 23.5697 31.0198 23.5697 30.8708V22.1614C23.5697 22.0616 23.6682 21.9113 23.8158 21.9113ZM31.4358 19.8826H35.4639C35.6142 19.8826 35.7153 19.9877 35.7153 20.134V30.9214C35.7153 31.0704 35.6142 31.1715 35.4639 31.1715H31.4358C31.2854 31.1715 31.1857 31.0704 31.1857 30.9214V20.134C31.1857 19.9877 31.2854 19.8826 31.4358 19.8826ZM26.966 52.3006L34.989 52.4429C34.989 55.3217 33.5736 57.965 31.2136 59.5693L26.966 52.3006ZM26.4299 39.8849C28.3162 40.0299 29.5893 40.2614 31.2921 41.1115C34.55 42.8116 36.8168 46.2092 37.0044 50.0816L37.0509 50.6949H36.4377L27.1389 50.4102H26.6174L26.4299 39.8849ZM27.6577 49.2781L35.8244 49.5149C35.3375 44.8044 32.0517 41.9628 27.5633 41.0636L27.6577 49.2781ZM24.2735 51.4652L28.8523 59.3964C27.4369 60.1985 25.8805 60.6256 24.2735 60.6256C19.2223 60.6256 15.1157 56.5176 15.1157 51.4652C15.1157 46.5564 18.9869 42.4963 23.8957 42.3061L24.2735 51.4652Z"
        fill="white"
      />
    </svg>
  );

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    const search = e.target.value;
    console.log("search: " + search);
    if (search !== "") {
      const filteredUsers = reports.filter((user) =>
        user.userName.toLowerCase().includes(search.toLowerCase())
      );
      console.log(filteredUsers);
      setReports(filteredUsers);
    } else {
      setReports(reportData);
    }
  };

  const handleSort = () => {
    const sortedUsers = [...reports];
    sortedUsers.sort((a, b) => {
      const nameA = a.userName.toLowerCase();
      const nameB = b.userName.toLowerCase();
      if (nameA < nameB) return sortAscending ? -1 : 1;
      if (nameA > nameB) return sortAscending ? 1 : -1;
      return 0;
    });
    setSortAscending(!sortAscending);
    setReports(sortedUsers);
  };

  const handleDownloadCertificate = (certificateId) => {
    console.log(certificateId);
    navigate(`/certificate/${certificateId}`);
  };

  const handleGenerateCertificate = async (courseId) => {
    try {
      const body = {
        courseId: courseId,
      };
      console.log("purhcase", body);
      const certificateData = await postCertificate(body).unwrap();
      navigate(`/certificate/${certificateData.data.certificateId}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-full overflow-hidden md:pl-[3%] pl-[5%] pr-[10%] bg-inputBg">
      <div className="flex flex-col justify-between md:pt-[2%] pt-[10%] pb-[2%] w-full">
        <h2 className="text-heading md:text-[16px] text-[22px] font-medium leading-7 tracking-wider font-poppins">
          Hi {user.name},
        </h2>
        <p className="font-bold font-poppins md:text-[30px] text-[24px] md:my-[1%] my-[4%] text-heading">
          Welcome Back!
        </p>
      </div>
      <div className="flex flex-wrap flex-row justify-start mb-[3%]">
        <button
          className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "stats"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } mr-[0.5%] font-medium`}
          onClick={() => setButtonStatus("stats")}
        >
          Stats
        </button>
        <button
          className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "reports"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } mx-[0.5%] font-medium`}
          onClick={() => setButtonStatus("reports")}
        >
          Reports
        </button>
      </div>
      {buttonStatus === "stats" ? (
        <>
          <div className="flex flex-row flex-wrap ">
            <QuizScorecard
              icon={attemptsIcon}
              divStyle={divStyleAttempts}
              score={stats?.totalPurchases}
              title="Total Attempts"
            />
            <div className="mx-5"></div>
            <QuizScorecard
              icon={averageScore}
              divStyle={divStyleAverageScore}
              score={`${stats?.averageCompletion}%`}
              title="Average Completion"
            />
          </div>
          <div className="flex sm:flex-col md:flex-row justify-between flex-wrap">
            <div className="sm:w-full md:w-[68%] my-[5%]">
              <CourseBarChart data={range} />
            </div>
            <div className="w-[28%]">
              <CoursePieChart resultData={status} />
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-lg overflow-hidden mb-[5%]">
          <div className="overflow-x-auto">
            <div className="flex mx-[3%] my-[2%]">
              <p className="font-bold text-[22px]  text-left">Course Reports</p>
            </div>
            <div className="flex justify-between mb-4 px-2">
              <input
                placeholder="Search by name"
                value={searchText}
                onChange={handleSearch}
                className=" appearance-none border-[1px] border-lightGray rounded-md sm:w-[70%] md:w-[90%]  py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-poppins"
              />
              <button
                onClick={handleSort}
                className="sm:w-[30%] md:w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center sm:text-[12px] md:text-[18px]"
              >
                Sort by Name
              </button>
            </div>
            <table className="w-full border-[1px] h-full border-lightGray">
              <thead className="bg-[#F3F0FF] ">
                <tr className="bg-gray-200">
                  <th className="py-4 text-left px-6 text-heading">Name</th>
                  <th className="py-4 text-left px-6 text-heading">Email</th>
                  <th className="py-4 text-left px-6 text-heading">
                    Course Progress
                  </th>
                  <th className="py-4 text-left px-6 text-heading">
                    Completion Status
                  </th>
                  <th className="py-4 text-left px-6 text-heading">
                    Certificate
                  </th>
                  <th className="py-4 text-left px-6 text-heading">
                    Generate Certificate
                  </th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report, index) => {
                  return (
                    <tr
                      className="border-[1px] border-lightGray w-full sm:text-[12px] md:text-[16px]"
                      key={index}
                    >
                      <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                        {report?.name}
                      </td>
                      <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                        {report?.email}
                      </td>
                      <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                        <div>
                          <Progress
                            type="dashboard"
                            percent={report?.courseProgress}
                            gapDegree={40}
                            strokeWidth={8}
                            strokeColor="#1890ff"
                          />
                        </div>
                      </td>
                      <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                        {report?.completionStatus}
                      </td>
                      <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                        {report?.certificateId ? (
                          <button
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            onClick={() =>
                              handleDownloadCertificate(report.certificateId)
                            }
                          >
                            Download Certificate
                          </button>
                        ) : (
                          <span>N/A</span>
                        )}
                      </td>
                      <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                        <button
                          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                          onClick={() => handleGenerateCertificate(courseId)}
                        >
                          Generate Certificate
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseAnalytics;
