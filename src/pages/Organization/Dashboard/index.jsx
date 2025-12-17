import React, { useEffect, useState } from "react";
import Courses from "../../../assets/assets/courses.png";
import Purchased from "../../../assets/assets/purchased.png";
import Revenue from "../../../assets/assets/revenue.png";
import User from "../../../assets/assets/User.png";
import courseIcon from "../../../assets/assets/icon-2.svg";
import purchaseIcon from "../../../assets/assets/icon-1.svg";
import revenueIcon from "../../../assets/assets/icon.svg";
import userIcon from "../../../assets/assets/user.svg";
import Cards from "../../../assets/assets/cardImage.png";

import { BsBookFill } from "react-icons/bs";

import { Drawer } from "antd";
import {
  useAnalyticsForOrganizationQuery,
  useGetUsersByOrganizationQuery,
  useRevenueForOrganizationQuery,
} from "../../../features/analytics/analyticsApiSlice";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import { useSelector } from "react-redux";
import Scorecard from "../../Dashboard/components/Scorecard";
import RevenueChart from "../../Dashboard/components/RevenueChart";
import UserTable from "../../Dashboard/components/UserTable";

const OrganizationDashboard = () => {
  const organization = useSelector(selectCurrentUser);
  const [organizationId, setOrganizationId] = useState(organization?.id);
  const [analytics, setAnalytics] = useState({
    revenueGenerated: 0,
    totalCourses: 0,
    totalPurchasedCourses: 0,
    totalUsers: 0,
    topPurchasedCourses: [],
  });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [revenue, setRevenue] = useState([]);
  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [userSelected, setUserSelected] = useState(null);
  const analyticsQuery = useAnalyticsForOrganizationQuery(organizationId);
  const { data: revenueData } = useRevenueForOrganizationQuery(organizationId);
  const usersQuery = useGetUsersByOrganizationQuery({
    organizationId,
    page,
    limit,
  });
  const user = useSelector(selectCurrentUser);
  const divStyle = {
    backgroundImage: `url(${Courses})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "200px",
  };
  const divPurchasedStyle = {
    backgroundImage: `url(${Purchased})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "200px",
  };
  const divRevenueStyle = {
    backgroundImage: `url(${Revenue})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "200px",
  };

  const divUserStyle = {
    backgroundImage: `url(${User})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "200px",
  };

  useEffect(() => {
    if (analyticsQuery.data) {
      setAnalytics(analyticsQuery.data);
    }
  }, [analyticsQuery.data]);

  useEffect(() => {
    if (usersQuery.data) {
      setUsers(usersQuery.data.users);
    }
  }, [usersQuery.data]);

  useEffect(() => {
    if (revenueData) {
      setRevenue(revenueData);
    }
  }, [revenueData]);

  function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const monthsOfYear = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const day = daysOfWeek[date.getDay()];
    const dateOfMonth = date.getDate();
    const month = monthsOfYear[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    const ampm = hours >= 12 ? "pm" : "am";

    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? "0" + minutes : minutes;

    const formattedDateTime = `${day} ${dateOfMonth}, ${month}, ${year} ${hours}:${minutes}${ampm}`;
    return formattedDateTime;
  }

  const totalCount = usersQuery.data?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / limit);

  const handlePageChange = (newPage, isDisabled = false) => {
    if (isDisabled) return;
    setPage(newPage);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };

  const showDrawer = (user) => {
    setOpen(true);
    setUserSelected(user);
  };
  const onClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    console.log(organization);
    setOrganizationId(organization?.id);
  }, [organization]);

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
      <div className="flex flex-row flex-wrap justify-between ">
        <Scorecard
          icon={courseIcon}
          divStyle={divStyle}
          score={analytics.totalCourses}
          title="Total Courses"
        />
        <Scorecard
          icon={purchaseIcon}
          divStyle={divPurchasedStyle}
          score={analytics.totalPurchasedCourses}
          title="Total Purchased"
        />
        <Scorecard
          icon={revenueIcon}
          divStyle={divRevenueStyle}
          score={analytics.revenueGenerated}
          title="Total Revenue"
        />
        <Scorecard
          icon={userIcon}
          divStyle={divUserStyle}
          score={analytics.totalUsers}
          title="Total Users"
        />
        <div className="w-full my-[5%]">
          <h1 className="text-2xl font-bold my-4">Revenue Chart</h1>
          <RevenueChart data={revenue} />
        </div>
        <>
          <UserTable
            users={users}
            formatTimestamp={formatTimestamp}
            handlePageChange={handlePageChange}
            page={page}
            totalPages={totalPages}
            showDrawer={showDrawer}
          />
        </>
        <p className="font-poppins font-bold text-[20px] mt-[5%]">
          Top Seller Courses
        </p>
        <div className="flex flex-row flex-wrap my-4  w-full">
          {analytics.topPurchasedCourses.map((course) => (
            <div
              className="flex flex-col rounded-md bg-white md:pt-[2%] pt-[4%] pb-[1%] md:px-[2%] px-[4%] sm:w-full md:w-[48%] lg:w-[48%] xl:w-[31%] mx-[1%] md:mb-[2%] mb-[5%] shadow-custom"
              onClick={() => setCourseId(id)}
            >
              <div className=" rounded-lg    border-[2px] border-lightGray">
                <img
                  src={Cards}
                  className="w-full h-[20vh] rounded-lg object-cover border-[2px] border-lightGray"
                />
              </div>

              <div className="">
                <div className="flex flex-row justify-between mt-[8%] pr-[3%] h-[5vh]">
                  <p className=" font-poppins md:text-[16px] text-[14px] font-bold text-heading ">
                    {course.courseName}
                  </p>
                  <p className=" font-poppins md:text-[16px] text-[14px] font-bold text-heading ">
                    Total Purchases: {course.totalPurchases}
                  </p>
                </div>
                <div className="flex flex-row justify-between mt-[10%] pr-[3%]">
                  <div className="w-[60%] flex flex-row">
                    <BsBookFill className="w-[8%] text-violet mx-[2%] my-[1%]  h-[70%]" />
                    <p className=" font-poppins md:text-[16px] text-[15px] font-normal text-cardText">
                      {course.courseLectures.length} Lectures
                    </p>
                  </div>
                  <div className="w-[50%] flex justify-end">
                    <p className=" font-poppins font-bold md:text-[20px] text-[18px] text-violet">
                      ${course?.coursePrice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Drawer
        title="User Details"
        placement="right"
        onClose={onClose}
        open={open}
      >
        <p className="font-poppins text-[20px] font-semibold text-heading">
          {" "}
          {userSelected?.name}
        </p>
        <p className="font-poppins text-[14px] font-normal text-heading mb-5">
          {userSelected?.email}
        </p>
        <p className="font-poppins text-[20px] font-semibold text-heading">
          Courses
        </p>
        {userSelected?.purchasedCourses.map((course, index) => (
          <div className="flex items-center justify-start mx-4 my-3">
            <p className="font-poppins text-[14px] font-medium text-heading">
              {index + 1}.
            </p>
            <p className="font-poppins text-[14px] font-medium text-heading">
              {course}
            </p>
          </div>
        ))}
      </Drawer>
    </div>
  );
};

export default OrganizationDashboard;
