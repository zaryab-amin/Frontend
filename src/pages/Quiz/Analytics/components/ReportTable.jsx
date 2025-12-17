import React from "react";
import { VscPassFilled } from "react-icons/vsc";
import { AiFillCloseCircle } from "react-icons/ai";

export function ReportTable(props) {
  return (
    <div className="bg-white rounded-lg overflow-hidden mb-[5%]">
      <div className="overflow-x-auto">
        <div className="flex mx-[3%] my-[2%]">
          <p className="font-bold text-[22px]  text-left">Quiz Report</p>
        </div>
        <div className="flex justify-between mb-4 px-2">
          <input
            placeholder="Search by name"
            value={props.searchText}
            onChange={props.handleSearch}
            className=" appearance-none border-[1px] border-lightGray rounded-md sm:w-[70%] md:w-[90%]  py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-poppins"
          />
          <button
            onClick={props.handleSort}
            className="sm:w-[30%] md:w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center sm:text-[12px] md:text-[16px]"
          >
            Sort by Name
          </button>
          <button
            className="sm:w-[30%] md:w-[12%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center sm:text-[12px] md:text-[16px]"
            onClick={props.downloadExcel}
          >
            Download Report
          </button>
        </div>
        <table className="w-full border-[1px] h-full border-lightGray">
          <thead className="bg-[#F3F0FF] ">
            <tr className="bg-gray-200">
              <th className="py-4 text-left px-6 text-heading">Name</th>
              <th className="py-4 text-left px-6 text-heading">Email</th>
              <th className="py-4 text-left px-6 text-heading">Report</th>
              <th className="py-4 text-left px-6 text-heading">Score</th>
              <th className="py-4 text-left px-6 text-heading">Time Taken</th>
              <th className="py-4 text-left px-6 text-heading">Result</th>
            </tr>
          </thead>
          <tbody>
            {props.reports.map((report, index) => {
              return (
                <tr
                  className="border-[1px] border-lightGray w-full"
                  key={index}
                >
                  <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                    {report?.userName}
                  </td>
                  <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                    {report?.userEmail}
                  </td>
                  <td className="flex  mt-[7%]">
                    <button
                      className="text-white hover:text-blue-700 mr-4 mb-2 py-1 md:mb-0 bg-violet rounded-md w-[22%] sm:w-[100%] md:w-[60%] lg:w-[40%] xl:w-[60%] sm:text-[12px] md:text-[16px]"
                      onClick={() => props.handleReport(report.reportId)}
                    >
                      <div className=" flex flex-row items-center justify-center">
                        <p>Report</p>
                      </div>
                    </button>
                  </td>
                  <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                    {report?.score}
                  </td>
                  <td className="py-4 px-6 font-poppins sm:text-[12px] md:text-[16px]">
                    {report?.timeTaken}
                  </td>
                  <td className="py-4 px-6 font-poppins ">
                    {report.result === "Fail" ? (
                      <div className="flex ">
                        <AiFillCloseCircle className="w-[15%] h-[100%] mr-1 text-red sm:hidden md:block" />
                        <p className="sm:text-[12px] md:text-[16px]">
                          {report?.result}
                        </p>
                      </div>
                    ) : (
                      <div className="flex ">
                        <VscPassFilled className="w-[15%] h-[100%] mr-1 text-green-600 sm:hidden md:block" />
                        <p className="sm:text-[12px] md:text-[16px]">
                          {report?.result}
                        </p>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
