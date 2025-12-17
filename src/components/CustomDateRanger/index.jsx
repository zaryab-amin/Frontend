import React, { useState, useEffect } from "react";
import { DatePicker, Button } from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import "./DateRangePicker.css"; // We'll create this CSS file

const { RangePicker } = DatePicker;

const CustomDateRangePicker = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);

  // Convert initial value to dayjs
  const dateValue = value ? [dayjs(value[0]), dayjs(value[1])] : null;

  const handleChange = (dates) => {
    if (dates) {
      // Convert dayjs to Date objects
      const startDate = dates[0].startOf("day").toDate();
      const endDate = dates[1].endOf("day").toDate();
      onChange([startDate, endDate]);
      setOpen(false);
    }
  };

  const formatDisplayDate = (dates) => {
    if (!dates || !dates.length) return "Select date range";
    return `${dayjs(dates[0]).format("MMM D, YYYY")} - ${dayjs(dates[1]).format(
      "MMM D, YYYY"
    )}`;
  };

  return (
    <div className="custom-date-picker-wrapper">
      {/* Display Button */}
      <Button
        icon={<CalendarOutlined />}
        onClick={() => setOpen(!open)}
        className="date-display-button"
        style={{
          height: "40px",
          padding: "0 16px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "#fff",
          border: "1px solid #E5E7EB",
        }}
      >
        <span>{formatDisplayDate(value)}</span>
      </Button>

      {/* Date Picker */}
      <div style={{ position: "relative" }}>
        <RangePicker
          open={open}
          value={dateValue}
          onChange={handleChange}
          onOpenChange={setOpen}
          style={{
            position: "absolute",
            visibility: "hidden",
            width: 0,
            height: 0,
          }}
          popupClassName="custom-date-range-popup"
          allowClear={false}
          format="MMM D, YYYY"
        />
      </div>
    </div>
  );
};

export default CustomDateRangePicker;
