import React, { useEffect } from "react";
import {
  Button,
  Flex,
  Image,
  Modal,
  SimpleGrid,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../components/CustomToast";

const UserModal = ({ opened, onClose, userData, onDataUpdate, userType }) => {
  console.log("userType------------------>", userType || userData?.userType);
  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      role: "user",
      userType: userType || userData?.userType,
    },
    validate: {
      name: (value) => (!value ? "Name is required" : null),
      email: (value) => {
        if (!value) return "Email is required";
        if (!/^\S+@\S+$/.test(value)) return "Invalid email format";
        return null;
      },
      role: (value) => (!value ? "Role is required" : null),
    },
  });

  useEffect(() => {
    form.setFieldValue("userType", userType || userData?.userType);
  }, [userType]);

  useEffect(() => {
    if (opened && Object.keys(userData || {})?.length) {
      form.setValues({
        name: userData?.name || "",
        email: userData?.email || "",
        role: ["organization", "super-admin"].includes(userData?.role)
          ? "admin"
          : userData?.role || "user",
        userType: userType || userData?.userType,
      });
    } else if (!opened) {
      resetForm();
    }
  }, [userData, opened, userType]);

  const { mutateAsync: createInviteUser, isLoading: isInviteUserPending } =
    useMutation({
      mutationKey: ["createInviteUser"],
      mutationFn: async (values) => {
        const dataToSubmit = {
          ...values,
          userType: userType || userData?.userType,
        };
        const res = await api.post(`${API_URL}/users/inviteUser`, dataToSubmit);
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("User created successfully");
      },
      onError: (error) => {
        showErrorNotification(
          error?.response?.data?.message || "Failed to create user"
        );
      },
    });

  const {
    mutateAsync: updateInviteUser,
    isLoading: isInviteUserUpdatePending,
  } = useMutation({
    mutationKey: ["updateInviteUser", userData?._id],
    mutationFn: async (values) => {
      const dataToSubmit = {
        ...values,
        userType: userType || userData?.userType,
      };
      const res = await api.put(
        `${API_URL}/users/${userData?._id}`,
        dataToSubmit
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("User updated successfully");
    },
    onError: (error) => {
      showErrorNotification(
        error?.response?.data?.message || "Failed to update user"
      );
    },
  });

  const resetForm = () => {
    form.reset();
    form.setValues({
      name: "",
      email: "",
      role: "user",
      userType: userType,
    });
  };

  const handleSubmit = async (values) => {
    try {
      const submissionValues = {
        ...values,
        userType: userType,
      };

      if (Object.keys(userData || {})?.length) {
        await updateInviteUser(submissionValues);
      } else {
        await createInviteUser(submissionValues);
      }
      resetForm();
      onDataUpdate();
      onClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleCancel}
      size="xl"
      radius="md"
      withCloseButton={false}
      // classNames={{
      //   content: "bg-[var(--bgGrey)] bg-no-repeat bg-auto",
      //   body: "bg-[var(--bgGrey)] !bg-transparent",
      // }}
      styles={{
                content: {
                  backgroundColor: "#1A1A1B",
                  color: "#d1d5db",
                  border: "1px solid #4b4b4b",
                },
                header: {
                  backgroundColor: "#1A1A1B",
                  color: "#fff",
                  borderBottom: "1px solid #4b4b4b",
                },
                title: {
                  color: "#fff",
                  fontWeight: 600,
                },
                body: {
                  backgroundColor: "#1A1A1B",
                  color: "#d1d5db",
                },
                close: {
                  color: "#d1d5db",
                  "&:hover": { backgroundColor: "#3a3a3a", borderRadius: "50%" },
                },
              }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-[22px] font-semibold text-white">
            {Object.keys(userData)?.length ? "Update User" : "Add User"}
          </h2>
          <p className="text-[14px] text-gray-300">
            {Object.keys(userData)?.length
              ? "You can update user information"
              : "Please add user information"}
          </p>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          {/* <Image src={IconClose} alt="close icon" /> */}
        </button>
      </div>

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <SimpleGrid spacing={20} verticalSpacing={"xl"} cols={2}>
          <TextInput
            label="Name"
            placeholder="Username"
            styles={{
              wrapper: {
                height: "unset",
              },
              input: {
                fontSize: 15,
                height: 50,
                fontWeight: 500,
              },
              label: {
                fontSize: 14,
                color: "#d1d5db",
                marginBottom: 10,
              },
            }}
            {...form.getInputProps("name")}
          />
          <TextInput
            label="Email"
            type="email"
            placeholder="abc@gmail.com"
            styles={{
              wrapper: {
                height: "unset",
              },
              input: {
                fontSize: 15,
                height: 50,
                fontWeight: 500,
              },
              label: {
                fontSize: 14,
                color: "#d1d5db",
                marginBottom: 10,
              },
            }}
            {...form.getInputProps("email")}
          />
          <Flex direction={"column"}>
            <Text className="text-[14px] text-gray-300 mb-[10px]">
              Select User Role
            </Text>
            <Flex align={"center"} gap={10}>
              <Button
                variant={form.values.role === "admin" ? "filled" : "outline"}
                className="text-[15px] text-white"
                style={{
                  backgroundColor:
                    form.values.role === "admin" ? "#427A8A" : "transparent",
                  borderColor: "#4b4b4b",
                }}
                h={50}
                radius={14}
                onClick={() => form.setFieldValue("role", "admin")}
              >
                Admin
              </Button>
              <Button
                className="text-[15px] text-white"
                variant={form.values.role === "user" ? "filled" : "outline"}
                style={{
                  backgroundColor:
                    form.values.role === "user" ? "#427A8A" : "transparent",
                  borderColor: "#4b4b4b",
                }}
                h={50}
                radius={14}
                onClick={() => form.setFieldValue("role", "user")}
              >
                User
              </Button>
            </Flex>
            {form.errors?.role && (
              <Text mt={3} c={"#fa5252"} className="text-[10px]">
                {form.errors?.role}
              </Text>
            )}
          </Flex>
        </SimpleGrid>
        <div className="flex justify-center gap-3 mt-[30px]">
          <Button
            variant="outline"
            className="mr-2 text-white border-[#4b4b4b]"
            onClick={handleCancel}
            radius={15}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            radius={15}
            className="text-white"
            loading={isInviteUserUpdatePending || isInviteUserPending}
            loaderProps={{ type: "dots", color: "white" }}
          >
            {Object.keys(userData)?.length ? "Update User" : "Add User"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UserModal;
