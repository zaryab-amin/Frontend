import { useState } from "react";
import {
  Group,
  Box,
  Button,
  Text,
  TextInput,
  Flex,
  Checkbox,
} from "@mantine/core";
import styles from "./style.module.css";
import { IconCircleCheckFilled, IconDeviceFloppy } from "@tabler/icons-react";

const YesNoToggle = ({ form, onSave, isLoading }) => {
  const [saveError, setSaveError] = useState("");

  const handleSave = () => {
    // Reset previous errors
    setSaveError("");

    // Validate correct option is selected
    if (!form.values.correctOption?.length) {
      setSaveError("Please select the correct answer");
      return;
    }

    // Call the onSave prop if validation passes
    onSave && onSave(form.values);
  };

  return (
    <Box className="flex flex-col space-y-2 my-[4%]">
      <Text className="text-E4E4E4 text-sm font-medium">
        Select Correct Option
      </Text>

      <Flex mt={3} gap={20} wrap="wrap" align="center">
        {form?.values?.options?.map((option, idx) => {
          const isSelected = form.values.correctOption?.includes(option.optionId);
          return (
            <TextInput
              key={option.optionId}
              w="100%"
              maw={300}
              size="md"
              placeholder="Enter your option"
              classNames={{
                input: `bg-[#1E1E22] text-E4E4E4 border border-[#3a3a3a] rounded-md ${
                  isSelected ? "border-green-500" : ""
                }`,
              }}
              leftSection={
                <Box
                  className={`px-2 rounded-lg ${
                    isSelected ? "bg-white" : "bg-[#2a2a2a]"
                  }`}
                >
                  <Text
                    className={`${isSelected ? "text-green-500" : "text-E4E4E4"} font-bold`}
                  >
                    {option.value[0]}
                  </Text>
                </Box>
              }
              rightSection={
                isSelected ? (
                  <IconCircleCheckFilled color="#34BFA2" />
                ) : (
                  <Checkbox
                    value={option.optionId}
                    onChange={() => handleOptionSelect(option.optionId)}
                    styles={{
                      input: {
                        backgroundColor: "#2a2a2a",
                        borderColor: "#3a3a3a", // border for dark mode
                      },
                      label: {
                        color: "#E4E4E4", // label text color
                      },
                      icon: {
                        color: "#34BFA2", // check mark color
                      },
                    }}
                  />

                )
              }
              {...form.getInputProps(`options.${idx}.value`)}
            />
          );
        })}
      </Flex>

      {saveError && (
        <Text mt={1} size="sm" color="red">
          {saveError}
        </Text>
      )}
    </Box>
  );
};

export default YesNoToggle;
