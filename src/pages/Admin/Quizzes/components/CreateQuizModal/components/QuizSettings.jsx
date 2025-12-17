import {
  Box,
  Button,
  Group,
  Select,
  Switch,
  Text,
  TextInput,
} from "@mantine/core";
import { IconDiamond, IconThumbUp, IconWallet } from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { API_URL } from "../../../../../../config";
import { api } from "../../../../../../config/api";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../../components/CustomToast";

const QuizSettings = ({ quizId, quiz }) => {
  // State for all form fields
  const [formData, setFormData] = useState({
    quizType: "free",
    quizPrice: "",
    screenshotTime: "",
    isTabSwiching: false,
    attemptsOfQuiz: "",
  });

  useEffect(() => {
    if (quiz) {
      setFormData({
        quizType: quiz.quizType || "free",
        quizPrice: quiz.quizPrice?.toString() || "",
        screenshotTime: quiz.screenshotTime?.toString() || "",
        isTabSwiching: quiz.isTabSwiching || false,
        attemptsOfQuiz: quiz.attemptsOfQuiz?.toString() || "",
      });
    }
  }, [quiz]);

  // Screenshot timer options
  const screenshotOptions = [
    { value: "0", label: "Don't take screenshots" },
    { value: "30", label: "Every 30 seconds" },
    { value: "60", label: "Every 1 minute" },
    { value: "120", label: "Every 2 minutes" },
    { value: "300", label: "Every 5 minutes" },
  ];

  // Attempts options
  const attemptOptions = [
    { value: "1", label: "1 Attempt" },
    { value: "3", label: "3 Attempts" },
    { value: "5", label: "5 Attempts" },
    { value: "10", label: "10 Attempts" },
  ];

  const { mutate: saveSettings, isLoading: loadingSettings } = useMutation(
    async (body) => {
      const response = await api.put(
        `${API_URL}/quiz/updateSettings/${quizId}`,
        body
      );
      return response.data;
    },
    {
      onSuccess: (res) => {
        console.log("res------->", res.data);
        showSuccessNotification("Quiz setting successfully");
      },
      onError: (error) => showErrorNotification("Failed to add quiz"),
    }
  );

  // Handle form submission
  const handleSubmit = async () => {
    const payload = {
      quizType: formData.quizType,
      quizPrice:
        formData.quizType === "premium" ? Number(formData.quizPrice) : 0,
      screenshotTime: Number(formData.screenshotTime),
      isTabSwiching: formData.isTabSwiching,
      attemptsOfQuiz:
        formData.attemptsOfQuiz === "unlimited"
          ? "unlimited"
          : Number(formData.attemptsOfQuiz),
    };

    console.log("Submitting payload:", payload);
    await saveSettings(payload);
  };

  return (
    <Box className="py-8 px-8 w-full h-full bg-[#121416] text-[#E4E4E4]">
      <Box className="bg-[#1E1E22] border border-[#3A3A3A] rounded-2xl p-8 space-y-6">
        <Text className="text-2xl font-semibold mb-4">
          General Settings
        </Text>

        <SettingOption
          label="Quiz Type"
          description="Select free or premium mode."
        >
          <Group spacing="md">
            {["free", "premium"].map((type) => (
              <Button
                key={type}
                variant={formData.quizType === type ? "filled" : "outline"}
                leftSection={type === "free" ? <IconThumbUp /> : <IconDiamond />}
                className={`${
                  formData.quizType === type
                    ? "!bg-[var(--primaryBlue)] text-white"
                    : "bg-transparent border border-[#3A3A3A] text-[#E4E4E4]"
                }`}
                onClick={() => setFormData({ ...formData, quizType: type })}
                radius="md"
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Button>
            ))}
            {formData.quizType === "premium" && (
              <TextInput
                placeholder="Enter Price"
                value={formData.quizPrice}
                onChange={(e) =>
                  setFormData({ ...formData, quizPrice: e.target.value })
                }
                leftSection={<IconWallet />}
                classNames={{
                  input:
                    "bg-[#121416] border border-[#3A3A3A] text-[#E4E4E4] rounded-md",
                }}
              />
            )}
          </Group>
        </SettingOption>

        <SettingOption label="Tab Switching" description="Allow users to switch tabs.">
          <Switch
            size="lg"
            checked={formData.isTabSwiching}
            onChange={(e) =>
              setFormData({ ...formData, isTabSwiching: e.currentTarget.checked })
            }
          />
        </SettingOption>

        <SettingOption label="Screenshot Timer" description="Capture user screen intervals.">
          <Select
            data={[
              { value: "0", label: "No screenshots" },
              { value: "60", label: "Every 1 minute" },
              { value: "120", label: "Every 2 minutes" },
            ]}
            value={formData.screenshotTime}
            onChange={(v) => setFormData({ ...formData, screenshotTime: v })}
            classNames={{
              input:
                "bg-[#121416] border border-[#3A3A3A] text-[#E4E4E4] rounded-md",
              dropdown: "bg-[#1E1E22] text-[#E4E4E4]",
            }}
          />
        </SettingOption>

        <Box className="flex justify-end pt-4">
          <Button
            loading={loadingSettings}
            onClick={handleSubmit}
            className="!bg-[var(--primaryBlue)] text-white font-medium px-8"
          >
            Save Settings
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

const SettingOption = ({ label, description, children }) => (
   <Box className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-[#2A2A2E] pb-4">
    <Box>
      <Text className="font-semibold text-lg">{label}</Text>
      <Text className="text-sm text-[#A9A9A9]">{description}</Text>
    </Box>
    <Box>{children}</Box>
  </Box>
);

export default QuizSettings;
