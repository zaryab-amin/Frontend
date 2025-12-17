import { TextInput, Text } from "@mantine/core";
import { useState } from "react";

export const CustomTextInput = ({
  label,
  placeholder,
  maxLength = 100, // Default max length
  value,
  onChange,
  error,
  ...props
}) => {
  const [charCount, setCharCount] = useState(value?.length || 0);

  const handleChange = (e) => {
    const newValue = e.target.value;
    if (newValue.length <= maxLength) {
      setCharCount(newValue.length);
      onChange(e); // Propagate the change back to the parent
    }
  };

  return (
    <div className="relative mb-4">
      <TextInput
        label={label}
        placeholder={placeholder}
        radius="md"
        size="lg"
        value={value}
        onChange={handleChange}
        error={error}
        styles={{
          input: {
            backgroundColor: "rgba(255, 255, 255, 0.45)",
            border: "2px solid #ECEDF2",
            padding: "12px 16px",
            fontSize: "16px",
            color: "#383838",
          },
          label: {
            color: "rgba(56, 56, 56, 0.8)",
            fontWeight: 500,
            fontSize: "13px",
            marginBottom: "8px",
          },
        }}
        {...props}
      />

      <Text
        size="sm"
        color="gray"
        className="absolute bottom-2 right-4 text-xs"
      >
        {charCount}/{maxLength}
      </Text>
    </div>
  );
};
