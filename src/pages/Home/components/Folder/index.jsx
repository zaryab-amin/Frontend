import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Input, Form, Dropdown, Menu } from "antd";
import {
  DeleteOutlined,
  ArrowLeftOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import "../../../../index.css";
import { FaRegFolderOpen } from "react-icons/fa";
import {
  useCreateFolderMutation,
  useDeleteFolderMutation,
  useGetFoldersQuery,
  useRenameFolderMutation,
} from "../../../../features/folder/folderApipSlice";
import { CiMenuKebab } from "react-icons/ci";
import { ToastContainer, toast } from "react-toastify";

const Folder = ({
  setQuizId,
  unPublishedMenu,
  publishedMenu,
  quizId,
  Edit,
  Delete,
}) => {
  const [folders, setFolders] = useState([]);
  const [path, setPath] = useState([{ id: "root", name: "root" }]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [currentFolderId, setCurrentFolderId] = useState(null);

  const handleEditFolder = () => {
    setShowRenameModal(true);
  };

  const {
    data,
    isLoading: folderLoading,
    refetch,
  } = useGetFoldersQuery({ currentFolderId });

  const [createFolder, { isLoading }] = useCreateFolderMutation();
  const [deleteFolder, { isLoading: deleteLoading }] =
    useDeleteFolderMutation();
  const [renameFolder, { isLoading: renameLoading }] =
    useRenameFolderMutation();

  const handleDeleteFolder = async () => {
    try {
      const newFolder = {
        folderId: quizId,
      };
      const resp = await deleteFolder(newFolder).unwrap();
      toast.success(resp.message);
      refetch();
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  const handleBack = () => {
    const newPath = path.slice(0, -1);
    setPath(newPath);
    console.log(newPath);
    const parentFolderId =
      newPath.length > 0 ? newPath[newPath.length - 1].id : null;
    setCurrentFolderId(parentFolderId);
  };

  const handleOpenFolder = (folder) => {
    setPath([...path, { id: folder._id, name: folder.name }]);
    setCurrentFolderId(folder._id);
  };

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const newFolder = {
        name: newFolderName,
        updatedAt: new Date().toISOString().split("T")[0],
        parentFolderId: currentFolderId,
      };
      const folder = await createFolder(newFolder).unwrap();
      toast.success(folder.message);
      setNewFolderName("");
      setIsModalVisible(false);
      refetch();
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  const handleEditOk = async () => {
    const newFolder = {
      folderId: quizId,
      name: newFolderName,
      updatedAt: new Date().toISOString().split("T")[0],
    };

    const folder = await renameFolder(newFolder).unwrap();
    refetch();
    setNewFolderName("");
    setShowRenameModal(!showRenameModal);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setShowRenameModal(!showRenameModal);
  };

  const folderMenu = (
    <Menu>
      <Menu.Item key="2">
        <div className="flex flex-row" onClick={handleEditFolder}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Rename
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="3">
        <div className="flex flex-row" onClick={handleDeleteFolder}>
          <img src={Delete} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Delete
          </a>
        </div>
      </Menu.Item>
    </Menu>
  );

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

    const formattedDateTime = `${day} ${dateOfMonth}, ${month}, ${year}`;
    return formattedDateTime;
  }

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex flex-row">
          {record.isFolder && <FaRegFolderOpen className="w-7 h-5 mr-2" />}
          {text}
        </div>
      ),
    },
    {
      title: "Created By",
      dataIndex: "createdBy",
      key: "createdBy",
    },
    {
      title: "Last Updated",
      dataIndex: "updatedAt",
      key: "updatedAt",
      render: (text) => <p>{formatTimestamp(text)}</p>,
    },
    {
      title: "Total Items",
      dataIndex: "totalItems",
      key: "totalItems",
    },
    {
      title: "Actions",
      key: "actions",
      render: (text, record) => (
        <Dropdown
          overlay={
            record.isPublished === false
              ? unPublishedMenu
              : record.isPublished === true
              ? publishedMenu
              : folderMenu
          }
          placement="bottomRight"
          trigger={["click"]}
          arrow
          onClick={() => setQuizId(record.quizId || record.folderId)}
        >
          <CiMenuKebab
            className="w-[10%] h-[70%] text-heading cursor-pointer"
            onClick={() => setQuizId(record.quizId || record.folderId)}
          />
        </Dropdown>
      ),
    },
  ];

  useEffect(() => {
    if (data) {
      const transformedData = data.data.map((item) => ({
        ...item,
        isFolder: !item.attemptsOfQuiz,
        createdBy: item.created_by ? item.created_by.name : "Unknown",
        totalItems:
          (item.subfolders ? item.subfolders.length : 0) +
          (item.quizzes ? item.quizzes.length : 0),
      }));
      setFolders(transformedData);
    }
  }, [data]);

  return (
    <div className="folder-container w-full h-full overflow-auto">
      <div className="flex flex-row justify-between">
        {path.length > 1 && (
          <Button
            type="primary"
            icon={<ArrowLeftOutlined />}
            onClick={handleBack}
            className="mb-4 bg-violet"
          >
            Back
          </Button>
        )}
        <div className="flex flex-row justify-end w-full">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={showModal}
            className="mb-4 bg-violet"
          >
            Create Folder
          </Button>
        </div>
      </div>

      <Table
        dataSource={folders}
        columns={columns}
        rowKey="_id"
        className="w-full custom-table"
        pagination={false}
        scroll={{ y: 300 }}
        onRow={(record) => {
          return {
            onClick: () => {
              if (record.isFolder) {
                handleOpenFolder(record);
              }
            },
            style: { cursor: record.isFolder ? "pointer" : "default" },
          };
        }}
      />
      <Modal
        title="Create New Folder"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Create Folder"
        okButtonProps={{ className: "bg-violet" }}
        confirmLoading={isLoading}
        cancelButtonProps={{ disabled: isLoading }}
      >
        <Form layout="vertical">
          <Form.Item label="Folder Name">
            <Input
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
            />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title="Rename Folder"
        visible={showRenameModal}
        onOk={handleEditOk}
        onCancel={handleCancel}
        okText="Save"
        okButtonProps={{ className: "bg-violet" }}
        confirmLoading={renameLoading}
        cancelButtonProps={{ disabled: renameLoading }}
      >
        <Form layout="vertical">
          <Form.Item label="Folder Name">
            <Input
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
            />
          </Form.Item>
        </Form>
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

export default Folder;
