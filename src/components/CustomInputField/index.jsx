import { TextInput } from "@mantine/core";

export const CustomTextInput = ({
  label,
  placeholder,
  value,
  onChange,
  error,
  ...props
}) => {
  return (
    <div className="mb-4">
      <TextInput
        label={label}
        placeholder={placeholder}
        radius="md"
        size="lg"
        value={value}
        onChange={onChange}
        error={error}
        styles={{
          input: {
            backgroundColor: "rgba(255, 255, 255, 0.45)",
            border: "none",
            padding: "12px 16px",
          },
          label: {
            color: "#383838",
            fontWeight: 500,
            fontSize: "13px",
            marginBottom: "8px",
          },
        }}
        {...props}
      />
    </div>
  );
};
