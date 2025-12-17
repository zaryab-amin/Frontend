import { useState } from "react";
import {
  Modal,
  TextInput,
  Textarea,
  Button,
  ActionIcon,
  Text,
  Box,
  Radio,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { IconHeadset } from "@tabler/icons-react";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../components/CustomToast";
import { api } from "../../config/api";
import { API_URL } from "../../config";

export default function CustomerSupportPopUp() {
  const [opened, { open, close }] = useDisclosure(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const lg = useMediaQuery("(min-width: 1100px)");
  const md = useMediaQuery("(min-width: 900px)");
  const sm = useMediaQuery("(min-width: 500px)");
  const xs = useMediaQuery("(min-width: 350px)");

  const form = useForm({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      message: "",
      subject: "General Inquiry", // Default subject
    },
    validate: {
      firstName: (value) =>
        value.trim().length < 1 ? "First name is required" : null,
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      message: (value) =>
        value.trim().length < 1 ? "Message is required" : null,
      subject: (value) =>
        value.trim().length < 1 ? "Subject is required" : null,
    },
  });

  const handleSubmit = async (values) => {
    setIsLoading(true);

    try {
      const data = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        message: values.message,
        subject: values.subject,
      };

      const response = await api.post(`${API_URL}/support/send-email`, data);

      showSuccessNotification(
        response.data.message || "Message sent successfully"
      );
      setSubmitted(true);
      form.reset();
      setTimeout(() => {
        close();
        setSubmitted(false);
      }, 2000);
    } catch (error) {
      console.error("API Error:", error);
      showErrorNotification(
        error?.response?.data?.message || "Failed to send message"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyles = {
    input: {
      height: "3rem",
      borderRadius: "12px",
      fontSize: "15px",
      backgroundColor: "#121416",
      color: "white",
      borderColor: "#4b4b4b",
      "&:focus": {
        borderColor: "#427A8A",
        outline: "none",
      },
    },
  };

  const textareaStyles = {
    input: {
      minHeight: "120px",
      fontSize: "15px",
      borderRadius: "12px",
      backgroundColor: "#121416",
      color: "white",
      borderColor: "#4b4b4b",
      "&:focus": {
        borderColor: "#427A8A",
        outline: "none",
      },
    },
  };
  return (
    <div className="p-4">
      <div
        className="flex space-x-2 cursor-pointer items-center"
        onClick={open}
      >
        <IconHeadset className="text-white w-[32px] h-[32px]" />
        <Text c="white" size={lg ? "20px" : "12px"} fw={600}>
          Customer Support
        </Text>
      </div>
      <Modal
        opened={opened}
        onClose={close}
        withCloseButton={false}
        centered
        size="xl"
        overlayProps={{ blur: 4 }}
        radius="lg"
        styles={{
          content: {
            backgroundColor: "transparent",
            padding: 0,
            boxShadow: "none",
            border: "none",
          },
          body: {
            padding: "2rem",
            backgroundColor: "#1A1A1B",
            borderRadius: "1rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          },
        }}
        classNames={{
          header: "hidden",
        }}
      >
        <form
          onSubmit={form.onSubmit(handleSubmit)}
          className="w-full space-y-6"
        >
          <h2 className="text-3xl font-semibold text-white text-center">
            Let's Work Together
          </h2>

          <p className="text-gray-300 text-center w-full max-w-[500px] mx-auto">
            Have questions or feedback? We're here to help. Send us an email,
            and we'll respond within 24 hours
          </p>

          {/* First and Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-white">
                First Name
              </label>
              <TextInput
                radius={0}
                placeholder="Doe"
                className="border rounded-lg border-cardBorder"
                styles={inputStyles}
                {...form.getInputProps("firstName")}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-white">
                Last Name
              </label>
              <TextInput
                placeholder="Doe"
                styles={inputStyles}
                className="border rounded-lg border-cardBorder"
                {...form.getInputProps("lastName")}
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-white">
              Your Email Address
            </label>
            <TextInput
              placeholder="john.doe@email.com"
              required
              styles={inputStyles}
                className="border rounded-lg border-cardBorder"
              {...form.getInputProps("email")}
            />
          </div>

          <div>
            <p className="text-sm font-medium text-white mb-2">Select Subject</p>

            <Radio.Group {...form.getInputProps("subject")} name="subject">
              <div className="flex flex-wrap gap-4">
                {[
                  "General Inquiry",
                  "Sales Inquiry",
                  "Technical Support",
                  "Book a Demo",
                ].map((label) => (
                  <Radio
                    key={label}
                    value={label}
                    label={label}
                    className="basis-1/4 min-w-[100px] max-w-[150px] truncate border rounded-lg border-cardBorder p-2"
                    styles={{
                      root:{
                        background:"#121416"
                      },
                      label: {
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        color: "white",
                      },
                      radio: {
                        backgroundColor: "#1A1A1B",
                        borderColor: "#4b4b4b",
                        "&:checked": {
                          backgroundColor: "#427A8A",
                          borderColor: "#427A8A",
                        },
                      },
                    }}
                  />
                ))}
              </div>
            </Radio.Group>
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-white">Message</label>
            <Textarea
              placeholder="Your message here..."
              required
              className="border rounded-lg border-cardBorder"
              minRows={4}
              styles={textareaStyles}
              {...form.getInputProps("message")}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
            className="!bg-primaryBlue h-full p-5 font-semibold text-[#FFFFFF] text-lg transition-colors duration-200 !mt-10 hover:bg-[#7b4db4]"
          >
            Submit
          </Button>
        </form>
      </Modal>
    </div>
  );
}
