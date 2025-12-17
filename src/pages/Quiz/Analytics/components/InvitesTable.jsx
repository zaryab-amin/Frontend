import React, { useState } from "react";
import { VscPassFilled } from "react-icons/vsc";
import { AiFillCloseCircle } from "react-icons/ai";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import { Spin } from "antd";

export function InvitesTable({
  inviteReportData,
  searchText,
  handleSearch,
  handleSort,
  limit,
  invitesLoading,
  page,
  setPage,
}) {
  console.log(invitesLoading);

  const totalCount = inviteReportData?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / limit);

  const handlePageChange = (newPage, isDisabled = false) => {
    if (isDisabled) return;
    setPage(newPage);
  };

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
    <div className="bg-white rounded-lg overflow-hidden mb-[5%]">
      <div className="overflow-x-auto">
        <div className="flex mx-[3%] my-[2%]">
          <p className="font-bold text-[22px]  text-left">
            Quiz Invites Report
          </p>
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
            className="sm:w-[30%] md:w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center sm:text-[12px] md:text-[16px]"
          >
            Sort by Name
          </button>
        </div>
        <Spin spinning={invitesLoading} delay={100}>
          <table className="w-full border-[1px] h-full border-lightGray">
            <thead className="bg-[#F3F0FF] ">
              <tr className="bg-gray-200">
                <th className="py-4 text-left px-6 text-heading">User Name</th>
                <th className="py-4 text-left px-6 text-heading">Email</th>
                <th className="py-4 text-left px-6 text-heading">Invited By</th>
                <th className="py-4 text-left px-6 text-heading">Invited At</th>
                <th className="py-4 text-left px-6 text-heading">Submission</th>
              </tr>
            </thead>

            <tbody>
              {inviteReportData?.map((report, index) => {
                const { user, invitedBy, isSubmitted, createdAt } = report;
                return (
                  <tr
                    className="border-[1px] border-lightGray w-full"
                    key={index}
                  >
                    <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                      {user?.name}
                    </td>
                    <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                      {user?.email}
                    </td>
                    <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                      {invitedBy?.name}
                    </td>
                    <td className="py-4 px-6 font-poppins ">
                      {formatTimestamp(createdAt)}
                    </td>
                    <td
                      className={`py-4 px-6 font-poppins sm:text-[12px] md:text-[16px] font-bold ${
                        !isSubmitted ? "text-red" : "text-green-600"
                      }`}
                    >
                      {isSubmitted ? "Submitted" : "Pending"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Spin>
      </div>
      <div className="flex justify-between items-center py-3 w-full bg-white">
        <div className="w-full flex justify-end ">
          <div
            className="w-[2%] py-1  border-[1px] border-lightGray flex items-center justify-center     rounded-md cursor-pointer"
            onClick={() => handlePageChange(page - 1, page === 1)}
            disabled={page === 1}
          >
            <GrFormPrevious
              className={`w-[100%] h-[58%] text-[19px] ${
                page === 1 ? "opacity-50" : ""
              }`}
            />
          </div>
          <div
            className="w-[2%] py-1 mx-[0.5%] border-[1px] border-lightGray flex items-center justify-center     rounded-md cursor-pointer"
            onClick={() => handlePageChange(page + 1, page === totalPages)}
            disabled={page === totalPages}
          >
            <GrFormNext
              className={`w-[100%] h-[58%] text-[19px] ${
                page === totalPages ? "opacity-50" : ""
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
