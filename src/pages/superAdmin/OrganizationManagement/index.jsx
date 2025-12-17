import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import { ToastContainer, toast } from "react-toastify";
import { MdEmail } from "react-icons/md";
import { TbEdit } from "react-icons/tb";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import "react-toastify/dist/ReactToastify.css";
import EditUser from "../../UserManagement/components/EditUser";
import { useDeleteUserMutation } from "../../../features/users/deleteUserApiSlice";
import {
  useDeleteOrganizationMutation,
  useEditOrganizationMutation,
  useEditOrganizationStatusMutation,
  useEditOrganizationVerifyStatusMutation,
  useGetAllOrganizationsQuery,
  useGetOrganizationsQuery,
} from "../../../features/organization/organizationAPISlice";
import AddOrganizationForm from "./components/AddOrganizationForm";
import EditOrganizationForm from "./components/EditOrganizationForm";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import classNames from "classnames";

const OrganizationManagement = () => {
  const [organizations, setOrganizations] = useState([]);
  const [organization, setOrganization] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const { data, isSuccess, isError, error, refetch } = useGetOrganizationsQuery(
    {
      page,
      limit,
      search: searchText,
    }
  );

  const [editOrganizationStatus, { isLoading: editStatusLoading }] =
    useEditOrganizationStatusMutation();

  const [editOrganizationVerifyStatus] =
    useEditOrganizationVerifyStatusMutation();

  const [deleteOrganization, { isLoading }] = useDeleteOrganizationMutation();

  useEffect(() => {
    if (data) {
      setOrganizations(data.data);
    }
  }, [data]);

  const toggleSwitch = async (data) => {
    try {
      const body = {
        email: data?.organization.email,
        isChecked: !data?.organization.isActive,
      };
      console.log(body);
      const resp = await editOrganizationStatus(body).unwrap();
      toast.success(resp.message);
      refetch();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleVerifySwitch = async (data) => {
    try {
      const body = {
        email: data?.organization.email,
        isChecked: !data?.organization.isVerified,
      };
      console.log(body);
      const resp = await editOrganizationVerifyStatus(body).unwrap();
      toast.success(resp.message);
      refetch();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (organization) => {
    setOrganization(organization);
    setEditModal(true);
  };

  const handleDelete = async (id) => {
    try {
      console.log("delete", id);
      const resp = await deleteOrganization(id).unwrap();
      toast.success(resp.message);
      refetch();
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  const handleSort = () => {
    const sortedUsers = [...organizations];
    sortedUsers.sort((a, b) => {
      const nameA = a?.organization?.name?.toLowerCase();
      const nameB = b?.organization?.name?.toLowerCase();
      if (nameA < nameB) return sortAscending ? -1 : 1;
      if (nameA > nameB) return sortAscending ? 1 : -1;
      return 0;
    });
    setSortAscending(!sortAscending);
    setOrganizations(sortedUsers);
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
  useEffect(() => {
    console.table(organizations);
  }, [organizations]);

  const handlePageChange = (newPage, isDisabled = false) => {
    if (isDisabled) return;
    setPage(newPage);
    setSearchText("");
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };

  const totalCount = data?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / limit);

  return (
    <div className="md:p-8 p-4 w-full sm:h-[90vh] lg:h-full bg-inputBg">
      <h1 className="md:text-[21px] text-xl text-heading font-bold mb-8">
        Organization Management
      </h1>
      <div className="flex justify-end my-2">
        <button
          onClick={() => setAddModal(true)}
          className=" w-[15%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
        >
          Add new Organization
        </button>
      </div>
      <div className="flex justify-between mb-4">
        <input
          placeholder="Search by name"
          value={searchText}
          onChange={handleSearch}
          className=" appearance-none border-[1px] border-lightGray rounded-md w-[90%]  py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-poppins"
        />
        <button
          onClick={handleSort}
          className=" w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
        >
          Sort by Name
        </button>
      </div>
      <div className="bg-white rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-[1px] h-full border-lightGray">
            <thead className="bg-[#F3F0FF] ">
              <tr className="bg-gray-200">
                <th className="py-4 text-left px-6 text-heading">Name</th>
                <th className="py-4 text-left px-6 text-heading">Email</th>

                <th className="py-4 text-left px-6 text-heading">Users</th>
                <th className="py-4 text-left px-6 text-heading">Last Login</th>
                <th className="py-4 text-left px-6 text-heading">
                  Subscription Status
                </th>
                <th className="py-4 text-left px-6 text-heading">Verify</th>
                <th className="py-4 text-left px-6 text-heading">Active</th>
                <th className="py-4 text-left px-6 text-heading">Actions</th>
              </tr>
            </thead>
            <tbody>
              {organizations.map((data) => (
                <tr
                  key={data.organization._id}
                  className="border-[1px] border-lightGray w-full"
                >
                  <td className="py-4 px-6 font-poppins ">
                    {data.organization.name}
                  </td>
                  <td className="py-4 px-6">
                    <div className=" flex flex-row w-full ">
                      <div className="w-[90%]">
                        <p className="font-poppins">
                          {" "}
                          {data.organization.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6 font-poppins ">{data.usersCount}</td>
                  <td className="py-4 px-6 font-poppins ">
                    {formatTimestamp(data.organization.lastLogin)}
                  </td>
                  <td className="py-4 px-6 font-poppins ">
                    {data.organization.subscriptionStatus}
                  </td>
                  <td className="py-4 px-6 font-poppins ">
                    <label className="flex items-center cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          id="toggleSwitch"
                          className="hidden"
                          checked={data?.organization.isVerified}
                          onChange={() => toggleVerifySwitch(data)}
                        />
                        <div
                          className={classNames(
                            "toggle-switch w-10 h-4 bg-gray-300 rounded-full shadow-inner",
                            {
                              "bg-blue-500": data?.organization.isVerified,
                            }
                          )}
                        ></div>
                        <div
                          className={classNames(
                            "toggle-switch-dot w-6 h-6 bg-white rounded-full shadow-md absolute top-0 left-0",
                            {
                              "transform translate-x-full":
                                data?.organization.isVerified,
                            }
                          )}
                        ></div>
                      </div>
                    </label>
                  </td>
                  <td className="py-4 px-6 font-poppins ">
                    <label className="flex items-center cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          id="toggleSwitch"
                          className="hidden"
                          checked={data?.organization.isActive}
                          onChange={() => toggleSwitch(data)}
                        />
                        <div
                          className={classNames(
                            "toggle-switch w-10 h-4 bg-gray-300 rounded-full shadow-inner",
                            {
                              "bg-blue-500": data?.organization.isActive,
                            }
                          )}
                        ></div>
                        <div
                          className={classNames(
                            "toggle-switch-dot w-6 h-6 bg-white rounded-full shadow-md absolute top-0 left-0",
                            {
                              "transform translate-x-full":
                                data?.organization.isActive,
                            }
                          )}
                        ></div>
                      </div>
                    </label>
                  </td>
                  <td className="py-4 px-1 flex sm:items-start md:items-center sm:w-[120%] md:w-[100%]">
                    <button
                      className="text-white hover:text-blue-700 mr-4 mb-2 py-1 md:mb-0 bg-violet rounded-md w-[42%] sm:w-[100%] md:w-[60%] lg:w-[100%] xl:w-[80%] "
                      onClick={() => handleEdit(data.organization)}
                    >
                      <div className=" flex flex-row items-center justify-center">
                        <AiFillEdit className="w-[8%] sm:w-[100%] md:w-[100%] lg:w-[100%] xl:w-[60%] h-[100%] mr-1 text-white " />
                      </div>
                    </button>
                    <button
                      className="text-white hover:text-blue-700 mr-4 py-1 mb-2 md:mb-0 bg-rose-500 rounded-md w-[22%] sm:w-[100%] md:w-[60%] lg:w-[40%] xl:w-[60%]  "
                      onClick={() =>
                        handleDelete(data.organization.organizationId)
                      }
                    >
                      <div className=" flex flex-row items-center justify-center p-1">
                        <AiFillDelete className=" w-[8%] sm:w-[100%] md:w-[100%] lg:w-[100%] xl:w-[100%] h-[100%] mr-1 text-white " />
                      </div>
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
      <Modal
        title=""
        open={editModal}
        destroyOnClose={true}
        closable={false}
        footer={null}
        className="bg-input"
      >
        <EditOrganizationForm
          setEditModal={setEditModal}
          organization={organization}
          refetch={refetch}
        />
      </Modal>
      <Modal
        title=""
        open={addModal}
        destroyOnClose={true}
        closable={false}
        footer={null}
        className="bg-input"
      >
        <AddOrganizationForm setAddModal={setAddModal} refetch={refetch} />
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

export default OrganizationManagement;
