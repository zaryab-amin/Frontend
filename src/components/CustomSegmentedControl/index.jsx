import { SegmentedControl } from "@mantine/core";

export default function CustomSegmentedControl({
  options,
  defaultValue,
  onChange,
  value,
}) {
  return (
    <SegmentedControl
      data={options}
      value={value || defaultValue}
      size="sm"
      className="mb-4 w-[96%] md:w-full"
      onChange={onChange}
      styles={{
        root: {
          height: "40px",
          borderRadius: "12px",
          backgroundColor: "#1A1A1B", // Dark grey background
          border: "1px solid #4b4b4b", // Dark border
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        },
        label: {
          padding: "0.3rem 1.5rem",
          fontWeight: "500",
          color: "#d1d5db", // Light grey for dark theme
          fontSize: "14px",
          "&[data-active]": {
            backgroundColor: "#427A8A", // Purple accent
            color: "#FFFFFF", // White text
            borderRadius: "12px",
            boxShadow: "inset 0 0 0 1px #4b4b4b", // Darker shadow
          },
        },
        control: {
          border: "none",
          backgroundColor: "transparent",
        },
        indicator: {
          backgroundColor: "#3a3a3a", // Darker shade for contrast
          color: "white",
          height: "36px",
          borderRadius: "8px",
          boxShadow: "inset 0 0 0 1px #4b4b4b", // Dark border
          transition: "transform 0.3s ease",
        },
      }}
    />
  );
}