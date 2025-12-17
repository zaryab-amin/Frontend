import { Select, Text } from "@mantine/core";

export const CustomSelect = ({
  label,
  placeholder,
  data,
  value,
  onChange,
  error,
  ...props
}) => {
  return (
    <div className="mb-4">
      <Select
        allowDeselect={false}
        label={label}
        placeholder={placeholder}
        data={data}
        value={value}
        onChange={onChange}
        error={error}
        radius="md"
        size="lg"
        className="rounded-lg"
        styles={{
          label: {
            color: "white",
          },
        
          input: {
            backgroundColor: "#3a3a3a",
            color: "#fff",
            border: "1px solid #4b4b4b",
          },
          dropdown: {
            backgroundColor: "#3a3a3a", 
            border: "1px solid #4b4b4b",
          },
          option: {
            padding: "8px 12px",
            fontSize: 14,
            color:"white",
            borderRadius: 6,
            border:"1px solid #4b4b4b",
          },
          item: {
            backgroundColor: "transparent",
            color: "#ffffff",
            "&[data-hovered]": {
              backgroundColor: "#3a3a3a",
            },
            "&[data-selected]": {
              backgroundColor: "#427A8A",
              color: "#ffffff",
            },
          },
          error: {
            color: "#ff4d4d",
          },
        }}
        {...props}
      />
    </div>
  );
};
