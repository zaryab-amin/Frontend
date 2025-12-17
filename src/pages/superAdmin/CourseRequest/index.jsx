import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { MdEmail } from "react-icons/md";
import "react-toastify/dist/ReactToastify.css";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import { useGetAllCoursesRequestsQuery } from "../../../features/courses/requestForCourseApiSlice";

const CourseRequest = () => {
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const userQuery = useGetAllCoursesRequestsQuery({
    page,
    limit,
    search: searchText,
  });

  const { refetch } = userQuery;

  useEffect(() => {
    if (userQuery?.data) {
      console.log("userQuery", userQuery.data);
      setUsers(userQuery?.data?.data);
    }
  }, [userQuery?.data]);

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    // const search = e.target.value;
    // console.log("search: " + search);
    // if (search !== "") {
    //   const filteredUsers = users.filter((user) =>
    //     user.name.toLowerCase().includes(search.toLowerCase())
    //   );
    //   console.log(filteredUsers);
    //   setUsers(filteredUsers);
    // } else {
    //   setUsers(userQuery?.data?.data);
    // }
  };

  const handleSort = () => {
    const sortedUsers = [...users];
    sortedUsers.sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      if (nameA < nameB) return sortAscending ? -1 : 1;
      if (nameA > nameB) return sortAscending ? 1 : -1;
      return 0;
    });
    setSortAscending(!sortAscending);
    setUsers(sortedUsers);
  };

  const handlePageChange = (newPage, isDisabled = false) => {
    if (isDisabled) return;
    setPage(newPage);
    setSearchText("");
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };

  const totalCount = userQuery?.data?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / limit);

  useEffect(() => {
    console.table(users);
  }, [users]);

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

  return (
    <div className="md:p-8 p-4 w-full sm:h-[90vh] lg:h-full bg-inputBg">
      <h1 className="md:text-[21px] text-xl text-heading font-bold mb-8">
        Course Request
      </h1>

      <div className="flex justify-between mb-4">
        <input
          placeholder="Search by title..."
          value={searchText}
          onChange={handleSearch}
          className=" appearance-none border-[1px] border-lightGray rounded-md w-[90%]  py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-poppins"
        />
        <button
          onClick={handleSort}
          className=" w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
        >
          Sort by title
        </button>
      </div>
      <div className="bg-white rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-[1px] h-full border-lightGray">
            <thead className="bg-[#F3F0FF] ">
              <tr className="bg-gray-200">
                <th className="py-4 text-left px-6 text-heading">
                  Course Title
                </th>
                <th className="py-4 text-left px-6 text-heading">
                  Course Type
                </th>
                <th className="py-4 text-left px-6 text-heading">
                  Course Price
                </th>
                <th className="py-4 text-left px-6 text-heading">Duration</th>
                <th className="py-4 text-left px-6 text-heading">
                  Request Made
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((course) => (
                <tr
                  key={course.id}
                  className="border-[1px] border-lightGray w-full"
                >
                  <td className="py-4 px-6 font-poppins ">
                    {course?.courseTitle}
                  </td>
                  <td className="py-4 px-6">{course?.courseType}</td>
                  <td className="py-4 px-6 font-poppins ">
                    $ {course?.coursePrice}
                  </td>
                  <td className="py-4 px-6 font-poppins ">
                    {course?.duration}
                  </td>
                  <td className="py-4 px-6 font-poppins ">
                    {formatTimestamp(course?.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex justify-between items-center py-3 w-full bg-white">
        <div className="w-full flex justify-end ">
          <div
            className="w-[2%] py-1  border-[1px] border-lightGray flex items-center justify-center     rounded-md cursor-pointer"
            onClick={() =>
              handlePageChange(page - 1, page === 1 || !totalPages)
            }
            disabled={page === 1}
          >
            <GrFormPrevious
              className={`w-[100%] h-[58%] text-[19px] ${
                page === 1 || !totalPages ? "opacity-50" : ""
              }`}
            />
          </div>
          <div
            className="w-[2%] py-1 mx-[0.5%] border-[1px] border-lightGray flex items-center justify-center     rounded-md cursor-pointer"
            onClick={() =>
              handlePageChange(page + 1, page === totalPages || !totalPages)
            }
            disabled={page === totalPages}
          >
            <GrFormNext
              className={`w-[100%] h-[58%] text-[19px] ${
                page === totalPages || !totalPages ? "opacity-50" : ""
              }`}
            />
          </div>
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

export default CourseRequest;
