import { useState } from "react";
import styles from "./style.module.css";
import {
  Box,
  TextInput,
  ActionIcon,
  Text,
  Checkbox,
  Flex,
} from "@mantine/core";
import {
  IconX,
  IconCircleCheckFilled,
  IconPlus,
  // IconDeviceFloppy,
} from "@tabler/icons-react";
import { generateRandomCharacters } from "../../../../../../utils";
import { capitalLetters } from "../../../../../../utils/constants";

const MCQS = ({ form }) => {
  const [newOption, setNewOption] = useState("");
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");

  const handleRemoveOption = (optionIdx) => {
    if (form.values.options.length <= 2) {
      setError("Minimum 2 options are required");
      return;
    }
    form.removeListItem("options", optionIdx);
    setError("");
  };

  const handleAddOption = () => {
    if (!newOption.trim()) {
      setError("Option cannot be empty");
      return;
    }

    if (form.values.options.length >= 4) {
      setError("Maximum 4 options allowed");
      return;
    }

    // Check for duplicate options
    const isDuplicate = form.values.options.some(
      (option) => option.value.toLowerCase() === newOption.trim().toLowerCase()
    );

    if (isDuplicate) {
      setError("This option already exists");
      return;
    }

    form.insertListItem("options", {
      optionId: `option-${generateRandomCharacters(6)}`,
      value: newOption.trim(),
    });
    setNewOption("");
    setError("");
    setSaveError("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && newOption) {
      e.preventDefault();
      handleAddOption();
    }
  };

  // const handleSave = () => {
  //   // Reset previous errors
  //   setSaveError("");

  //   // Validate all options have values
  //   const emptyOptions = form.values.options.some(
  //     (option) => !option.value.trim()
  //   );
  //   if (emptyOptions) {
  //     setSaveError("All options must have values");
  //     return;
  //   }

  //   // Validate minimum options
  //   if (form.values.options.length < 2) {
  //     setSaveError("Minimum 2 options are required");
  //     return;
  //   }

  //   // Validate correct option is selected
  //   if (!form.values.correctOption?.length) {
  //     setSaveError("Please select the correct answer");
  //     return;
  //   }

  //   // Call the onSave prop if all validations pass
  //   onSave && onSave(form.values);
  // };

  const isMaxOptionsReached = form.values.options.length >= 4;

  return (
    <Box mt={10}>
      <Text className="text-E4E4E4 mb-2 font-medium">Type and Select Answer</Text>
      {form?.values?.options?.map((option, idx) => (
        <Flex mt={12} align={"center"} key={option.optionId}>
          <TextInput
            w={"100%"}
            size="md"
            placeholder="Enter your option"
            classNames={{
              input: `text-E4E4E4 bg-[#1E1E22] border border-[#3a3a3a] rounded-md ${
              form.values.correctOption.includes(option.optionId) ? "border-green-500" : ""
              }`,
            }}
            leftSection={
              <Box
                className={`px-2 rounded-lg ${
                  form.values.correctOption.includes(option.optionId)
                    ? "bg-white"
                    : "bg-[#2a2a2a]"
                }`}
              >
                <Text
                  className={`${
                    form.values.correctOption.includes(option.optionId)
                      ? "text-green-500"
                      : "text-E4E4E4"
                  } font-bold`}
                >
                  {capitalLetters[idx]}
                </Text>
              </Box>
            }
            rightSection={
              form.values.correctOption.includes(option.optionId) ? (
                <IconCircleCheckFilled
                  color="#34BFA2"
                  onClick={() => {
                    form.setFieldValue(
                      "correctOption",
                      form.values.correctOption.filter((co) => co !== option.optionId)
                    );
                  }}
                />
              ) : (
                <Checkbox
                  value={option.optionId}
                  onChange={() => {
                    form.setFieldValue(
                      "correctOption",
                      form.values.correctOption.includes(option.optionId)
                        ? form.values.correctOption.filter((co) => co !== option.optionId)
                        : [...form.values.correctOption, option.optionId]
                    );
                    setSaveError("");
                  }}
                />
              )
            }
            {...form.getInputProps(`options.${idx}.value`)}
            onChange={(e) => {
              form.setFieldValue(`options.${idx}.value`, e.target.value);
              setSaveError("");
            }}
          />
          <ActionIcon
            onClick={() => handleRemoveOption(idx)}
            variant="transparent"
            disabled={form.values.options.length <= 2}
            title={
              form.values.options.length <= 2
                ? "Minimum 2 options required"
                : "Remove option"
            }
          >
            <IconX
              color={form.values.options.length <= 2 ? "#F9305566" : "#F93055B2"}
            />
          </ActionIcon>
        </Flex>
      ))}
      {!isMaxOptionsReached && (
        <TextInput
          w={"calc(100% - 30px)"}
          mt={3}
          placeholder="Type here and press Enter or click + to add option"
          value={newOption}
          onChange={(e) => {
            setNewOption(e.target.value);
            setError("");
          }}
          onKeyPress={handleKeyPress}
          classNames={{
            input: "bg-[#1E1E22] text-E4E4E4 border border-[#3a3a3a] rounded-md",
          }}
          leftSection={
            <ActionIcon
              onClick={handleAddOption}
              variant="transparent"
              disabled={!newOption.trim()}
              title={!newOption.trim() ? "Type an option first" : "Add option"}
            >
              <IconPlus
               color={
                !newOption.trim() ? "#9B9B9B" : "#E4E4E4"
                }
              />
            </ActionIcon>
          }
          error={error}
        />
      )}
      {isMaxOptionsReached && (
        <Text mt={12} size="sm" color="dimmed">
          Maximum number of options (4) reached
        </Text>
      )}
      {form.values.options.length < 2 && (
        <Text mt={8} size="sm" color="red">
          Please add at least {2 - form.values.options.length} more option(s)
        </Text>
      )}
      {saveError && (
        <Text mt={8} size="sm" color="red">
          {saveError}
        </Text>
      )}
    </Box>
  );
};

export default MCQS;
