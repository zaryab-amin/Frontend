import React, { useEffect, useState } from "react";
import { Modal } from "antd";
// import EditUser from "./components/EditUser";
import { ToastContainer, toast } from "react-toastify";
import { MdEmail } from "react-icons/md";
import { TbEdit } from "react-icons/tb";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import "react-toastify/dist/ReactToastify.css";
import { useGetAllUsersQuery } from "../../../features/users/getUsersApiSlice";
import { useGetUsersByOrganizationQuery } from "../../../features/organization/organizationAPISlice";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import { useSelector } from "react-redux";
import AddUser from "./components/AddUserForm";
import { useDeleteUserMutation } from "../../../features/users/deleteUserApiSlice";
import EditUser from "./components/EditUserForm";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";

const OrganizationUserManagement = () => {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const organization = useSelector(selectCurrentUser);
  const [organizationId, setOrganizationId] = useState(organization?.id);

  const { data, isSuccess, isError, error, refetch } =
    useGetUsersByOrganizationQuery({
      organizationId,
      page,
      limit,
    });

  const [deleteUser, { isLoading }] = useDeleteUserMutation();

  useEffect(() => {
    if (data) {
      console.log(users);
      setUsers(data.users);
    }
  }, [data]);

  const handleEdit = (user) => {
    setUser(user);
    setEditModal(true);
  };

  const handleDelete = async (id) => {
    try {
      console.log(id);
      const resp = await deleteUser(id).unwrap();
      toast.success(resp.message);
      refetch();
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    const search = e.target.value;
    console.log("search: " + search);
    if (search !== "") {
      const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
      );
      console.log(filteredUsers);
      setUsers(filteredUsers);
    } else {
      setUsers(data.users);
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
    setUsers(sortedUsers);
  };

  const handlePageChange = (newPage, isDisabled = false) => {
    if (isDisabled) return;
    setPage(newPage);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };

  const totalCount = data?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / limit);

  useEffect(() => {
    console.log(organization);
    setOrganizationId(organization?.id);
  }, [organization]);

  return (
    <div className="md:p-8 p-4 w-full sm:h-[90vh] lg:h-full bg-inputBg">
      <h1 className="md:text-[21px] text-xl text-heading font-bold mb-8">
        User Management
      </h1>
      <div className="flex justify-end my-2">
        <button
          onClick={() => setAddModal(true)}
          className=" w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
        >
          Add new User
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
                <th className="py-4 text-left px-6 text-heading">Role</th>
                <th className="py-4 text-left px-6 text-heading">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-[1px] border-lightGray w-full"
                >
                  <td className="py-4 px-6 font-poppins ">{user.name}</td>
                  <td className="py-4 px-6">
                    <div className=" flex flex-row w-full ">
                      <div className="w-[10%]">
                        <MdEmail className="w-[5%] sm:w-[100%] md:w-[100%] lg:w-[80%] xl:w-[55%] h-[100%] mr-2 text-violet " />
                      </div>
                      <div className="w-[90%]">
                        <p className="font-poppins"> {user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-poppins ">{user?.role}</td>
                  <td className="py-4 px-6 flex sm:items-start md:items-center sm:w-[120%] md:w-full">
                    <button
                      className="text-white hover:text-blue-700 mr-4 mb-2 py-1 md:mb-0 bg-violet rounded-md w-[22%] sm:w-[100%] md:w-[60%] lg:w-[40%] xl:w-[30%] "
                      onClick={() => handleEdit(user)}
                    >
                      <div className=" flex flex-row items-center justify-center">
                        <AiFillEdit className="w-[8%] sm:w-[0%] md:w-[20%] lg:w-[20%] xl:w-[10%] h-[100%] mr-1 text-white " />
                        <p>Edit</p>
                      </div>
                    </button>
                    <button
                      className="text-white hover:text-blue-700 mr-4 py-1 mb-2 md:mb-0 bg-rose-500 rounded-md w-[22%] sm:w-[100%] md:w-[60%] lg:w-[40%] xl:w-[30%]  "
                      onClick={() => handleDelete(user._id)}
                    >
                      <div className=" flex flex-row items-center justify-center">
                        <AiFillDelete className=" w-[8%] sm:w-[0%] md:w-[20%] lg:w-[20%] xl:w-[10%] h-[100%] mr-1 text-white " />
                        <p>Delete</p>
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
            onClick={() => handlePageChange(page - 1, page === 1)}
            disabled={page === 1}
          >
            <GrFormPrevious className={`w-[100%] h-[58%] text-[19px] ${page === 1 ? "opacity-50" : ""}`} />
          </div>
          <div
            className="w-[2%] py-1 mx-[0.5%] border-[1px] border-lightGray flex items-center justify-center     rounded-md cursor-pointer"
            onClick={() => handlePageChange(page + 1, page === totalPages)}
            disabled={page === totalPages}
          >
            <GrFormNext className={`w-[100%] h-[58%] text-[19px] ${page === totalPages ? "opacity-50" : ""}`} />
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
        <EditUser
          setEditModal={setEditModal}
          user={user}
          organizationId={organizationId}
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
        <AddUser
          setAddModal={setAddModal}
          refetch={refetch}
          organizationId={organizationId}
        />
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

export default OrganizationUserManagement;
