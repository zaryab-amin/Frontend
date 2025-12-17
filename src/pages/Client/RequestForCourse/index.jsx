import { useState } from "react";
import {
  Button,
  Group,
  Textarea,
  NumberInput,
  Select,
  Title,
  Text,
  Loader,
  Box,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { CustomTextInput } from "../../../components/CustomInputField";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";

import { useMutation } from "@tanstack/react-query";
import { showNotification } from "@mantine/notifications";
import { IconHelpHexagon, IconNotebook, IconVideo } from "@tabler/icons-react";
import { Wallet } from "../../../utils/SvgIcons";

function CourseTypeToggle({ form }) {
  const courseTypes = ["videos", "textLecture", "quiz"];
  const [selectedType, setSelectedType] = useState(
    form.values.courseType || "videos"
  );

  return (
    <div>
      <div className="text-primaryText font-medium text-xs mb-2">
        Course Type
      </div>
      <Group spacing="md">
        {courseTypes.map((type) => (
          <Button
            key={type}
            variant={selectedType === type ? "filled" : "outline"}
            className={`${
              selectedType === type ? "!bg-[var(--primaryBlue)]" : "bg-[#ECEDF2]"
            } w-full lg:w-[28%] text-lg lg:text-xs`}
            onClick={() => {
              setSelectedType(type);
              form.setFieldValue("courseType", type);
            }}
            leftSection={
              type == "videos" ? (
                <IconVideo />
              ) : type === "textLecture" ? (
                <IconNotebook />
              ) : (
                <IconHelpHexagon />
              )
            }
            radius="md"
            size="md"
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
        ))}
      </Group>
    </div>
  );
}

function CourseRequestForm() {
  const form = useForm({
    initialValues: {
      title: "",
      courseType: "videos",
      price: "",
      courseDescription: "",
      duration: "",
      howSoon: "",
    },

    validate: {
      title: (value) => (value.length < 2 ? "Title is too short" : null),
      price: (value) => (value <= 0 ? "Price must be greater than 0" : null),
      duration: (value) => (value.length < 1 ? "Duration is required" : null),
      howSoon: (value) => (value.length < 1 ? "Please select an option" : null),
    },
  });

  const submitReport = async (body) => {
    const response = await api.post(`${API_URL}/request-courses/`, body);
    return response.data;
  };

  const { mutate: submitRequest, isLoading } = useMutation(submitReport, {
    onSuccess: (data) => {
      console.log("Course Request Submission Response:", data);

      showNotification({
        title: "Course Request Submitted",
        message: "Your course request was successfully submitted!",
        color: "green",
      });
    },
    onError: (error) => {
      console.error("Error during submission:", error);
      showNotification({
        title: "Submission Failed",
        message:
          "There was an error submitting your course request. Please try again.",
        color: "red",
      });
    },
  });

  const handleFormSubmit = async (values) => {
    console.log("Form Submitted", values);
    submitRequest(values);
  };

  return (
    <div className="h-full py-2 lg:py-20 flex flex-col justify-center items-center">
      <div
        className="max-w-3xl  border-[1.5px] border-[#ECEDF2] mx-auto bg-[#ECEDF2] bg-opacity-45 p-6 rounded-3xl"
        // style={{ background: "rgba(234, 239, 244, 0.9)" }}
      >
        <Box className="flex flex-col justify-center items-center">
          <Title
            order={3}
            align="center"
            className="text-[#383838] font-semibold mb-4  text-lg lg:text-3xl leading-9"
          >
            Request a course you&#39;d like us to
            <br /> add to our platform
          </Title>
          <Text
            align="center"
            className="text-[#383838CC] text-[12px] lg:text-[15px] mb-6 lg:w-[70%]"
          >
            Please fill out the form below with your information, and we will do
            our best to create and add a course tailored to your needs.
          </Text>
        </Box>

        <form onSubmit={form.onSubmit(handleFormSubmit)}>
          <CustomTextInput
            label="Title for Course"
            placeholder="Special training ISO audit course"
            value={form.values.title}
            onChange={(e) => form.setFieldValue("title", e.target.value)}
            error={form.errors.title}
          />
          <div className="flex flex-col lg:flex-row  mb-4">
            <div className="mb-6 w-full">
              <CourseTypeToggle form={form} />
            </div>
            <Box className="lg:w-[35%]">
              <NumberInput
                label="Expected price"
                placeholder="$200"
                className="mb-6"
                radius="md"
                size="md"
                leftSection={<Wallet />}
                withAsterisk
                {...form.getInputProps("price")}
                styles={{
                  root: {
                    height: "35px",
                  },
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.45)",
                    border: "none",
                    padding: "12px 45px",
                  },
                  label: {
                    color: "rgba(56, 56, 56, 0.8)",
                    fontWeight: 500,
                    fontSize: "13px",
                    marginBottom: "8px",
                  },
                }}
              />
            </Box>
          </div>

          <Textarea
            label="Course Description"
            placeholder="Provide a brief overview of the course content."
            className="mb-6"
            radius="md"
            autosize
            minRows={3}
            {...form.getInputProps("courseDescription")}
            size="md"
            styles={{
              input: {
                backgroundColor: "rgba(255, 255, 255, 0.45)",
                border: "none",
                padding: "12px 16px",
              },
              label: {
                color: "rgba(56, 56, 56, 0.8)",
                fontWeight: 500,
                fontSize: "13px",
                marginBottom: "8px",
              },
            }}
          />

          <div className="flex flex-col lg:flex-row justify-between mb-4">
            <CustomTextInput
              label="Expected Duration"
              placeholder="12 lectures"
              value={form.values.duration}
              onChange={(e) => form.setFieldValue("duration", e.target.value)}
              error={form.errors.duration}
            />

            <Select
              label="How Soon"
              allowDeselect={false}
              placeholder="Within 2 months"
              className="mb-8"
              radius="md"
              data={[
                "Within 1 month",
                "Within 2 months",
                "Within 3 months",
                "Other",
              ]}
              withAsterisk
              {...form.getInputProps("howSoon")}
              size="md"
              classNames="w-full lg:w-1/2"
              styles={{
                root: {
                  height: "50px",
                },
                input: {
                  backgroundColor: "rgba(255, 255, 255, 0.45)",
                  border: "none",
                  padding: "12px 16px",
                },
                label: {
                  color: "rgba(56, 56, 56, 0.8)",
                  fontWeight: 500,
                  fontSize: "13px",
                  marginBottom: "8px",
                },
              }}
            />
          </div>
          <button
            type="submit"
            className="flex justify-center items-center px-7 py-3 cursor-pointer rounded-xl !bg-[var(--primaryBlue)] text-white text-sm font-semibold hover:bg-purple-950 transition-all w-full "
            disabled={isLoading}
          >
            {isLoading && <Loader size="xs" color="white" className="mr-2" />}
            {isLoading ? "Submitting..." : "Submit "}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CourseRequestForm;
