import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Table, Input, Button, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { selectCurrentUser } from "../../features/auth/authSlice";

const Coupon = () => {
  const user = useSelector(selectCurrentUser);
  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");

  const dummyCoupons = [
    {
      _id: "1",
      code: "DISCOUNT10",
      discountType: "percentage",
      discountValue: 10,
      expirationDate: "2024-12-31",
      usageLimit: 100,
      usageCount: 10,
      isActive: true,
    },
    {
      _id: "2",
      code: "FLAT50",
      discountType: "flat",
      discountValue: 50,
      expirationDate: "2024-06-30",
      usageLimit: 50,
      usageCount: 25,
      isActive: true,
    },
    {
      _id: "3",
      code: "NEWUSER20",
      discountType: "percentage",
      discountValue: 20,
      expirationDate: "2024-07-31",
      usageLimit: 200,
      usageCount: 100,
      isActive: false,
    },
  ];

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
    }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Search
          </Button>
          <Button
            onClick={() => handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ? record[dataIndex]
            .toString()
            .toLowerCase()
            .includes(value.toLowerCase())
        : "",
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(
          () => document.getElementById(`search-${dataIndex}`).select(),
          100
        );
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ""}
        />
      ) : (
        text
      ),
  });

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText("");
  };

  const columns = [
    {
      title: "Code",
      dataIndex: "code",
      key: "code",
    },
    {
      title: "Discount Type",
      dataIndex: "discountType",
      key: "discountType",
      filters: [
        { text: "Percentage", value: "percentage" },
        { text: "Flat", value: "flat" },
      ],
      onFilter: (value, record) => record.discountType.indexOf(value) === 0,
    },
    {
      title: "Discount Value",
      dataIndex: "discountValue",
      key: "discountValue",
    },
    {
      title: "Expiration Date",
      dataIndex: "expirationDate",
      key: "expirationDate",
      render: (text) => new Date(text).toLocaleDateString(),
    },
    {
      title: "Usage Limit",
      dataIndex: "usageLimit",
      key: "usageLimit",
    },
    {
      title: "Usage Count",
      dataIndex: "usageCount",
      key: "usageCount",
    },
    {
      title: "Is Active",
      dataIndex: "isActive",
      key: "isActive",
      render: (text) => (text ? "Yes" : "No"),
      filters: [
        { text: "Active", value: true },
        { text: "Inactive", value: false },
      ],
      onFilter: (value, record) => record.isActive === value,
    },
  ];

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    const search = e.target.value;
    console.log("search: " + search);
    // if (search !== "") {
    //   const filteredUsers = users.filter((user) =>
    //     user.name.toLowerCase().includes(search.toLowerCase())
    //   );
    //   console.log(filteredUsers);
    //   setUsers(filteredUsers);
    // } else {
    //   setUsers(data?.data);
    // }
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
      <h1 className="md:text-[21px] text-xl text-heading font-bold mb-8">
        Coupons
      </h1>
      <div className="flex justify-between mb-4">
        <input
          placeholder="Search by name"
          value={searchText}
          onChange={handleSearch}
          className=" appearance-none border-[1px] border-lightGray rounded-md w-[90%]  py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-poppins"
        />
        {/* <button
          onClick={handleSort}
          className=" w-[10%] mx-2 bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
        >
          Sort by Name
        </button> */}
      </div>
      <Table columns={columns} dataSource={dummyCoupons} rowKey="_id" />
    </div>
  );
};

export default Coupon;
