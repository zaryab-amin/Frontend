import React, { useEffect, useState } from "react";
import { GrFormPrevious, GrFormNext } from "react-icons/gr";
import { MdEmail } from "react-icons/md";
import Back from "../../../assets/assets/Back.svg";
import { AiFillEye } from "react-icons/ai";

const UserTable = ({
  users,
  formatTimestamp,
  handlePageChange,
  page,
  totalPages,
  showDrawer,
  ...rest
}) => {
  const [data, setData] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [sortAscending, setSortAscending] = useState(true);

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    const search = e.target.value;
    console.log("search: " + search);
    if (search !== "") {
      const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
      );
      console.log(filteredUsers);
      setData(filteredUsers);
    } else {
      setData(users);
    }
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
    setData(sortedUsers);
  };

  useEffect(() => {
    console.log("data---------------------->", users);
    setData(users);
  }, [users]);
  return (
    <>
      <div className=" rounded-lg overflow-hidden w-full mt-5">
        <div className="flex justify-between mb-4">
          <input
            placeholder="Search by name"
            value={searchText}
            onChange={handleSearch}
            className=" appearance-none border-[1px] border-lightGray rounded-md sm:w-[70%] lg:w-[90%]  py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-poppins"
          />
          <button
            onClick={handleSort}
            className=" sm:w-[30%] lg:w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center sm:text-[12px] lg:text-[16px]"
          >
            Sort by Name
          </button>
        </div>
        <div className="overflow-x-auto bg-white">
          <table className="w-full border-[1px] h-full border-lightGray">
            <thead className="bg-[#F3F0FF] ">
              <tr className="bg-gray-200">
                <th className="py-4 text-left px-6 text-heading">Name</th>
                <th className="py-4 text-left px-6 text-heading">Email</th>
                <th className="py-4 text-left px-6 text-heading">Courses</th>
                <th className="py-4 text-left px-6 text-heading">Last Login</th>
                <th className="py-4 text-left px-6 text-heading">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr
                  key={user._id}
                  className="border-[1px] border-lightGray w-full"
                >
                  <td className="py-4 px-6 font-poppins sm:text-[12px] lg:text-[16px]">
                    {user.name}
                  </td>
                  <td className="py-4 px-6">
                    <div className=" flex flex-row w-full ">
                      <div className="w-[10%]">
                        <MdEmail className="w-[5%] sm:w-[100%] md:w-[100%] lg:w-[80%] xl:w-[55%] h-[100%] mr-2 text-violet " />
                      </div>
                      <div className="w-[90%]">
                        <p className="font-poppins sm:text-[12px] lg:text-[16px]">
                          {" "}
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-poppins sm:text-[12px] lg:text-[16px]">
                    {/* {user.purchasedCourses.length} */}
                  </td>
                  <td className="py-4 px-6 font-poppins sm:text-[12px] lg:text-[16px]">
                    {formatTimestamp(user.lastLogin)}
                  </td>
                  <td className="py-4 px-6 font-poppins flex items-center justify-start ">
                    <button
                      className="bg-violet py-2 px-3 rounded-md text-white font-semibold flex items-center justify-center w-[100%] sm:text-[12px] lg:text-[16px]"
                      onClick={() => showDrawer(user)}
                    >
                      <AiFillEye className="mx-2 w-[13%] h-[10%] sm:hidden md:block" />
                      View Details
                    </button>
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
    </>
  );
};

export default UserTable;
