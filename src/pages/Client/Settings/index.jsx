import {
  ActionIcon,
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  FileButton,
  Flex,
  Group,
  Image,
  Modal,
  NumberInput,
  Paper,
  PasswordInput,
  SimpleGrid,
  Stack,
  Switch,
  Table,
  Tabs,
  Text,
  TextInput,
  Title,
  Tooltip,
} from "@mantine/core";
import SettingsBgImage from "../../../assets/SettingsBackground.png";
import {
  IconBrandStripe,
  IconCircleCheck,
  IconEdit,
  IconEye,
  IconInfoCircle,
  IconUsers,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import styles from "./style.module.css";
import { useMediaQuery } from "@mantine/hooks";
import { z } from "zod";
import { useAcademyStore } from "../../../store/useStore";
import { useForm, zodResolver } from "@mantine/form";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../components/CustomToast";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import {
  createSafeEmail,
  createSafeStringValidator,
} from "../../../utils/validators";
import CopyInput from "../../../components/CustomCopyInput";
import { loadStripe } from "@stripe/stripe-js";
import { showNotification } from "@mantine/notifications";
import { clearCookie } from "../../../utils/tokenUtils";
import { useNavigate } from "react-router-dom";
import SettingsActionButtons from "./components/SettingsActionButton";
import PricingModal from "./components/pricingModal";

const userSchema = () => {
  let userSchemaObj = {
    name: createSafeStringValidator()
      .min(2, { message: "Name cannot be empty." })
      .max(100, { message: "Name should have less then 100 letters" }),
    email: createSafeEmail(),
    userRole: z.string(),
  };
  return z.object({ ...userSchemaObj });
};

const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise = loadStripe(stripeKey);

const UpdateUsersModal = ({
  isOpen,
  onClose,
  currentUsers,
  organizationId,
}) => {
  const [newUserCount, setNewUserCount] = useState(0);

  useEffect(() => {
    if (currentUsers) {
      setNewUserCount(currentUsers);
    }
  }, [currentUsers]);

  const { mutate: updateUserSubscription, isLoading } = useMutation(
    async (body) => {
      const response = await api.put(
        `${API_URL}/subscription/update-users`,
        body
      );
      return response.data;
    },
    {
      onSuccess: async (purchaseData) => {
        console.log("Purchase Data:", purchaseData);
        const { sessionId } = purchaseData;
        const stripe = await stripePromise;
        if (sessionId) {
          const result = await stripe.redirectToCheckout({ sessionId });
          if (result.error) {
            showNotification({
              title: "Payment Error",
              message: result.error.message,
              color: "red",
            });
          }
        }
        showNotification({
          title: "User updated successfully.",
          message: "User updated successfully.",
          color: "green",
        });
      },
      onError: (error) => {
        console.error("Payment submission error:", error);
        showNotification({
          title: "User update failed.",
          message: "Unable to update your purchase. Please try again later.",
          color: "red",
        });
      },
    }
  );

  // const calculateProration = () => {
  //   const difference = newUserCount - currentUsers;
  //   const daysLeftInBilling = 15; // Example: You'd calculate this
  //   const daysInMonth = 30;
  //   const proration = difference * 5 * (daysLeftInBilling / daysInMonth);
  //   return proration;
  // };

  const handleSubmit = async () => {
    try {
      const stripe = await stripePromise;
      if (!stripe) throw new Error("Failed to load Stripe");
      const body = {
        organizationId: organizationId,
        currentUserCount: currentUsers,
        newUserCount: newUserCount,
      };
      updateUserSubscription(body); // Trigger purchase request
    } catch (error) {
      console.error("Stripe Error:", error);
      showNotification({
        title: "Stripe Initialization Error",
        message: "Unable to initialize payment. Please try again.",
        color: "red",
      });
    }
  };

  return (
    <Modal
      opened={isOpen}
      onClose={onClose}
      title={
        <Text size="lg" fw={600}>
          Update Number of Users
        </Text>
      }
      size="sm"
    >
      <div className="p-4">
        <div className="mb-6">
          <Text className="mb-2">Current Active Users: {currentUsers}</Text>
          <Text className="text-sm text-gray-500 mb-4">
            $5 per user per month
          </Text>

          <div className="flex items-center gap-4">
            <IconUsers className="text-primary" />
            <NumberInput
              value={newUserCount}
              onChange={(value) => setNewUserCount(value)}
              min={1}
              max={999}
              className="flex-1"
              placeholder="Enter new number of users"
            />
          </div>
        </div>

        {newUserCount !== currentUsers && (
          <div className="mb-4 p-3 bg-gray-50 rounded">
            <Text size="sm" className="text-gray-600">
              {newUserCount > currentUsers ? "Additional" : "Reduced"} Users:{" "}
              {Math.abs(newUserCount - currentUsers)}
            </Text>
            {/* <Text size="sm" className="text-gray-600">
              Prorated Amount: ${Math.abs(calculateProration()).toFixed(2)}
            </Text> */}
          </div>
        )}

        <div className="mt-4 border-t pt-4">
          <div className="flex justify-between mb-4">
            <Text>New Monthly Cost:</Text>
            <Text fw={600}>${(5 * newUserCount).toFixed(2)}</Text>
          </div>

          {/* {newUserCount !== currentUsers && (
            <div className="flex justify-between mb-4 text-sm text-gray-600">
              <Text>
                Immediate {newUserCount > currentUsers ? "Charge" : "Credit"}:
              </Text>
              <Text>${Math.abs(calculateProration()).toFixed(2)}</Text>
            </div>
          )} */}

          <Button
            className="w-full !bg-[var(--primaryBlue)] text-white hover:!bg-[var(--primaryBlue)]/90"
            onClick={handleSubmit}
            loading={isLoading}
            disabled={newUserCount === currentUsers}
          >
            {isLoading
              ? "Processing..."
              : newUserCount > currentUsers
              ? "Confirm Increase"
              : "Confirm Decrease"}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

const Settings = () => {
  const { trialInfo, trialExpired } = useAcademyStore();

  // Convert values to boolean if they're not already
  const isExpired = trialExpired === true || trialExpired === "true";
  const isRestricted =
    trialInfo?.isRestricted === true || trialInfo?.isRestricted === "true";

  // Set the initial tab to "billing" if trial is expired and restricted
  const initialTab = isExpired && isRestricted ? "billing" : "detail";
  const [activeTab, setActiveTab] = useState(initialTab);

  const [isEditing, setIsEditing] = useState(false);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isUpdateUserModalOpen, setIsUpdateUserModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(0);
  const resetRef = useRef(null);

  const md = useMediaQuery("(min-width: 800px)");

  const { user, setUser, updateOrganizationLogo, clearAuth } =
    useAcademyStore();

  const navigate = useNavigate();

  console.log("user------------>", user);

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      userRole: "",
      companyName: "",
      companyWebsite: "",
      phoneNumber: "",
    },
    validate: (values) => zodResolver(userSchema())(values),
  });

  const billingForm = useForm({
    initialValues: {
      accountType: "Training Maker Essential Yearly",
      subscriptionRenewal: "Enabled",
      billingEmail: "",
      creditCard: "",
      sellerAccount: "",
    },
  });

  const stripeForm = useForm({
    initialValues: {
      publishableKey: "",
      secretKey: "",
    },
  });

  useEffect(() => {
    if (isExpired && isRestricted) {
      // Set a short timeout to ensure everything is loaded properly
      const timer = setTimeout(() => {
        setActiveTab("billing");
        setIsUpgradeModalOpen(true);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isExpired, isRestricted]);

  useEffect(() => {
    if (user) {
      if (activeTab !== "detail" && user?.isSignatoryUser) {
        form.setValues({
          name: user?.name,
          email: user?.email,
          userRole: user?.role,
          companyName: user?.organization?.name,
          companyWebsite: user?.organization?.website,
          phoneNumber: user?.organization?.phoneNumber,
        });
        stripeForm.setValues({
          publishableKey: user?.organization?.stripePublishableKey,
          secretKey: user?.organization?.stripeSecretKey,
        });
        setCurrentUser(user?.organization?.numberOfUsers);
      } else {
        form.setValues({
          name: user?.name,
          email: user?.email,
          userRole: user?.role,
        });
      }
    }
  }, [user, activeTab]);

  const { data: invoices } = useQuery({
    queryKey: ["userInvoices"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/invoice/`);

        console.log(res.data.data);
        return res?.data.data;
      } catch (error) {
        console.error("Error fetching report stats:", error);
        return {};
      }
    },
    enabled: !!user,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (invoices) {
      console.log("invoices--------------->", invoices);
    }
  }, [invoices]);

  const {
    mutateAsync: updateUserSettings,
    isPending: isUserSettingsUpdating,
    isLoading: isUserSettingUpdating,
  } = useMutation({
    mutationKey: ["updateUserSettings"],
    mutationFn: async (values) => {
      const res = await api.put(`${API_URL}/users/updateSettings`, values);
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("User settings updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update user settings.");
    },
  });

  const {
    mutateAsync: updateCompanySettings,
    isPending: isCompanySettingsUpdating,
    isLoading: isCompanyLoadingSetting,
  } = useMutation({
    mutationKey: ["updateCompanySettings"],
    mutationFn: async (values) => {
      const res = await api.put(
        `${API_URL}/organization/update-organization`,
        values
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("company settings updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update company settings.");
    },
  });

  const {
    mutateAsync: updateUserNotificationSetting,
    isPending: isUserNotificationSettingUpdating,
  } = useMutation({
    mutationKey: ["toggleNotifications"],
    mutationFn: async (checked) => {
      const res = await api.put(`${API_URL}/users/toggleNotifications`, {
        isNotificationEnabled: checked,
      });
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("User settings updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update user settings.");
    },
  });

  const {
    mutateAsync: deleteUser,
    isPending: isDeleteUserPending,
    isLoading: isDeleteUserLoading,
  } = useMutation({
    mutationKey: ["deleteUser"],
    mutationFn: async (user) => {
      const res = await api.put(`${API_URL}/users/deactivate`, {
        userId: user,
      });
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Account deleted successfully");
      clearCookie("token");

      clearAuth();
      navigate("/");
    },
    onError: () => {
      showErrorNotification("Account deletion failed. Please try again.");
    },
  });

  const validateImageFile = (file) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      showErrorNotification("Invalid file type. Please upload an image file.");
      return false;
    }
    return true;
  };

  const { mutateAsync: uploadAvatar, isPending: isAvatarUploading } =
    useMutation({
      mutationKey: ["uploadAvatar"],
      mutationFn: async (file) => {
        if (!validateImageFile(file)) {
          return;
        }
        const formData = new FormData();
        formData.append("file", file);
        const res = await api.post(`${API_URL}/s3/uploadAvatar`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        return res.data;
      },
      onSuccess: (data) => {
        setUser({ ...user, avatar: data?.url }, user.role);
        resetRef.current?.();
        showSuccessNotification("User profile updated successfully");
      },
      onError: () => {
        resetRef.current?.();
        showErrorNotification("Failed to update profile.");
      },
    });

  const handleFileUpload = (file) => {
    uploadAvatar(file);
  };

  const { mutateAsync: uploadLogo, isPending: isLogoUploading } = useMutation({
    mutationKey: ["uploadLogo"],
    mutationFn: async (file) => {
      if (!validateImageFile(file)) {
        return;
      }
      const formData = new FormData();
      formData.append("file", file);
      const res = await api.post(`${API_URL}/s3/uploadLogo`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return res.data;
    },
    onSuccess: (data) => {
      console.log(data);
      updateOrganizationLogo(data?.url);
      resetRef.current?.();
      showSuccessNotification("Company profile updated successfully");
    },
    onError: () => {
      resetRef.current?.();
      showErrorNotification("Failed to update profile.");
    },
  });

  const handleCompanyFileUpload = (file) => {
    uploadLogo(file);
  };
  const handleReset = () => {
    form.setValues({
      name: user?.name,
      email: user?.email,
      userRole: user?.role,
    });
  };

  const handleSubmit = () => {
    try {
      form.validate();
      if (!form.isValid()) return;
      if (activeTab === "detail") {
        updateUserSettings(form.values);
      } else {
        updateCompanySettings(form.values);
      }
    } catch {
      showErrorNotification("Failed to update user settings.");
    }
  };

  const updateNotificationSetting = (isNotificationEnabled) => {
    setUser({ ...user, isNotificationEnabled }, user.role);
    updateUserNotificationSetting(isNotificationEnabled);
  };

  const handleDelete = () => {
    deleteUser(user?._id);
  };

  const VITE_API = import.meta.env.VITE_API;

  const pricingOptions = [
    {
      title: "Personal Plan",
      price: "$99 to $999",
      duration: "per course",
      features: [
        "Dashboard for personal progress tracker",
        "Discounts on future courses ",
        "Globally Accredited Certificate to demonstrate competency ",
        "Custom course request ",
      ],
      link: `${VITE_API}/register`,
    },
    {
      title: "Business Plan",
      price: "$5",
      duration: "per user/ per month",
      features: [
        "Self service sign up for users of org",
        "Business dashboard for admins ",
        "Personal dashboard for users",
        "AI support to help you generate your own course",
        "price your course on marketplace ",
        "Set recurring courses",
        "integration with vanta / Drata ( coming up)",
      ],
      link: `${VITE_API}/register-organization/price_1QYUMuDtiFqFMkgVKx1vph5f`,
    },
  ];

  const handleViewDetails = (pdfUrl) => {
    // Open PDF in new tab using browser's PDF viewer
    window.open(pdfUrl, "_blank");
  };

  const { mutate: purchaseSubscription, isLoading: subscriptionLoading } =
    useMutation(
      async (body) => {
        const response = await api.post(`${API_URL}/subscription/create`, body);
        return response.data;
      },
      {
        onSuccess: async (purchaseData) => {
          console.log("Purchase Data:", purchaseData);
          const { sessionId } = purchaseData;
          const stripe = await stripePromise;

          if (sessionId) {
            const result = await stripe.redirectToCheckout({ sessionId });
            if (result.error) {
              showNotification({
                title: "Payment Error",
                message: result.error.message,
                color: "red",
              });
            }
          }

          showNotification({
            title: "Payment Initiated",
            message: "Redirecting to payment gateway...",
            color: "green",
          });
        },
        onError: (error) => {
          console.error("Payment submission error:", error);
          showNotification({
            title: "Payment Submission Failed",
            message: "Unable to process your purchase. Please try again later.",
            color: "red",
          });
        },
      }
    );

  const { mutate: connectStripe, isLoading: connectStripeLoading } =
    useMutation(
      async (body) => {
        const response = await api.post(
          `${API_URL}/stripe/connect-stripe`,
          body
        );
        return response.data;
      },
      {
        onSuccess: async (purchaseData) => {
          console.log("Purchase Data:", purchaseData);

          showNotification({
            title: "Stripe Account Activated",
            message: "Stripe Account Activated Successfully",
            color: "green",
          });
          window.location.reload();
        },
        onError: (error) => {
          console.error("Payment submission error:", error);
          showNotification({
            title: "Stripe Account Activation Failed",
            message:
              "Unable to activate your stripe account. Please try again later.",
            color: "red",
          });
        },
      }
    );

  const { mutate: updateStripe, isLoading: updateStripeLoading } = useMutation(
    async (body) => {
      const response = await api.put(`${API_URL}/stripe/update-stripe`, body);
      return response.data;
    },
    {
      onSuccess: async (purchaseData) => {
        console.log("Purchase Data:", purchaseData);

        showNotification({
          title: "Stripe Account Updated ",
          message: "Stripe Account Updated Successfully",
          color: "green",
        });
      },
      onError: () => {
        showNotification({
          title: "Stripe Account Updation Failed",
          message:
            "Unable to update your stripe account. Please try again later.",
          color: "red",
        });
      },
    }
  );

  const handleStripeSubmit = async (e) => {
    e.preventDefault();

    const { publishableKey, secretKey } = stripeForm.values;

    // Basic key format validation
    if (!publishableKey.startsWith("pk_")) {
      showNotification({
        title: "Invalid Key Format",
        message: "Publishable key must start with 'pk_'",
        color: "red",
      });
      return;
    }

    if (!secretKey.startsWith("sk_")) {
      showNotification({
        title: "Invalid Key Format",
        message: "Secret key must start with 'sk_'",
        color: "red",
      });
      return;
    }

    const stripeData = {
      stripePublishableKey: publishableKey,
      stripeSecretKey: secretKey,
      organizationId: user?.organization?._id,
    };

    // Check if updating or connecting new
    if (user?.organization?.stripeAccountStatus === "active") {
      updateStripe(stripeData);
    } else {
      connectStripe(stripeData);
    }
  };

  const handleCheckout = async (numberOfUsers) => {
    try {
      const stripe = await stripePromise;
      if (!stripe) throw new Error("Failed to load Stripe");

      const body = {
        organizationId: user?.organization?._id,
        numberOfUsers: numberOfUsers,
      };
      purchaseSubscription(body); // Trigger purchase request
    } catch (error) {
      console.error("Stripe Error:", error);
      showNotification({
        title: "Stripe Initialization Error",
        message: "Unable to initialize payment. Please try again.",
        color: "red",
      });
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    };
    return date.toLocaleString("en-US", options);
  };

  const InvoiceModal = () => (
    <Modal
      opened={isInvoiceModalOpen}
      onClose={() => setIsInvoiceModalOpen(false)}
      title="Invoices"
      size="xl"
      styles={{
        header: {
          marginBottom: "20px",
        },
        title: {
          fontWeight: 600,
          fontSize: "18px",
        },
        close: {
          color: "gray",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.1)",
          },
        },
      }}
    >
      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Invoice No.</Table.Th>
            <Table.Th>Invoice Date</Table.Th>
            <Table.Th>Amount</Table.Th>
            <Table.Th>Action</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {invoices?.map((invoice) => (
            <Table.Tr key={invoice?._id}>
              <Table.Td>{invoice?.stripeInvoiceId}</Table.Td>
              <Table.Td>{formatDate(invoice?.createdAt)}</Table.Td>
              <Table.Td>{invoice?.amount}</Table.Td>
              <Table.Td>
                <Button
                  variant="subtle"
                  color="blue"
                  compact
                  onClick={() => handleViewDetails(invoice?.invoice_pdf)}
                >
                  View Details
                </Button>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Modal>
  );

  const PlansModal = ({ user }) => {
    const [isUserCountModalOpen, setIsUserCountModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [numberOfUsers, setNumberOfUsers] = useState(
      user?.organization?.numberOfUsers || 1
    );

    console.log(selectedPlan);

    console.log(user?.organization?.numberOfUsers);

    const handlePlanSelect = () => {
      // setSelectedPlan(plan);
      setIsUserCountModalOpen(true);
    };

    const handleFinalCheckout = () => {
      handleCheckout(numberOfUsers);
    };

    return (
      <>
        {isUpgradeModalOpen && (
          <PricingModal
            user={user}
            onClose={() => setIsUpgradeModalOpen(false)}
            handlePlanSelect={handlePlanSelect}
          />
        )}
        {/* <PricingModal /> */}
        {/* <Modal
          opened={isUpgradeModalOpen}
          onClose={() => setIsUpgradeModalOpen(false)}
          // title={
          //   <Text size="lg" fw={600}>
          //     Choose Your Desire Plan
          //   </Text>
          // }
          size="xl"
          className="bg-black"
          styles={{
            header: {
              marginBottom: "20px",
            },
            title: {
              fontWeight: 600,
              fontSize: "18px",
            },
            close: {
              color: "gray",
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.1)",
              },
            },
            modal: {
              backgroundColor: "#e0e6e3", // Adding the background color here
            },
          }}
        >
          <div className="flex flex-wrap ">
            {pricingOptions.map((option, index) => (
              <div key={index} className="w-full md:w-1/2 p-2">
                <div className="h-full flex flex-col justify-between backdrop-blur-lg border-[2px] border-primary border-opacity-50 rounded-xl overflow-hidden pb-[3%] px-4">
                  <div className="p-6">
                    <p className="text-[20px] mb-4">{option.title}</p>
                    <p className="mb-4">
                      <span className="text-[34px] font-bold mr-2">
                        {option.price}
                      </span>
                      <span className="text-neutral-400 text-[16px] tracking-tight">
                        / {option.duration}
                      </span>
                    </p>
                    <ul>
                      {option.features.map((feature, index) => (
                        <li key={index} className="my-[5%] flex items-center">
                          <IconCircleCheck className="text-primary" />
                          <span className="ml-2">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    className="inline-flex justify-center items-center w-full h-12 p-4 !bg-[var(--primaryBlue)] text-white text-xl hover:!bg-[var(--primaryBlue)] transition duration-200"
                    onClick={() => handlePlanSelect(option)}
                  >
                    Select Plan
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Modal> */}

        <Modal
          opened={isUserCountModalOpen}
          onClose={() => setIsUserCountModalOpen(false)}
          title={
            <Text size="lg" fw={600}>
              Number of Users
            </Text>
          }
          size="sm"
        >
          <div className="p-4">
            <div className="mb-6">
              <Text className="mb-2">How many users do you need?</Text>
              <Text className="text-sm text-gray-500 mb-4">
                {selectedPlan?.price} per user per month
              </Text>
              <div className="flex items-center gap-4">
                <IconUsers className="text-primary" />
                <NumberInput
                  value={numberOfUsers}
                  onChange={(value) => setNumberOfUsers(value)}
                  min={1}
                  max={999}
                  className="flex-1"
                  placeholder="Enter number of users"
                />
              </div>
            </div>
            <div className="mt-4 border-t pt-4">
              <div className="flex justify-between mb-4">
                <Text>Total Monthly Cost:</Text>
                <Text fw={600}>${(5 * numberOfUsers).toFixed(2)}</Text>
              </div>
              <Button
                className="w-full !bg-[var(--primaryBlue)] text-white hover:!bg-[var(--primaryBlue)]/90"
                loading={subscriptionLoading}
                disabled={subscriptionLoading}
                onClick={handleFinalCheckout}
              >
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </Modal>
      </>
    );
  };

  return (
    <Box>
      <Box>
        <Image src={SettingsBgImage} h={120} radius="md" />
      </Box>
      <Flex
        direction={md ? "row" : "column"}
        align={md ? "center" : "flex-start"}
        justify={"space-between"}
      >
        <Box mt={-20} ml={15}>
          <Flex align={"center"} gap={10}>
            <Box pos={"relative"}>
              <Avatar
                src={
                  activeTab === "detail"
                    ? user?.avatar
                    : user?.organization.organizationLogo
                }
                alt="it's me"
                w={130}
                h={130}
                styles={{
                  placeholder: {
                    background: "#1A1A1B",
                  },
                }}
              />
              <Box
                bg={"var(--primaryBlue)"}
                p={5}
                pos={"absolute"}
                bottom={0}
                right={0}
                className="rounded-full border-2 border-white"
              >
                <FileButton
                  resetRef={resetRef}
                  disabled={isAvatarUploading || isLogoUploading}
                  onChange={
                    activeTab === "detail"
                      ? handleFileUpload
                      : handleCompanyFileUpload
                  }
                  accept="image/png,image/jpeg,image/jpg"
                >
                  {(props) => (
                    <ActionIcon {...props} aria-label="Edit">
                      <IconEdit size={20} color="var(--mantine-color-white)" />
                    </ActionIcon>
                  )}
                </FileButton>
              </Box>
            </Box>
            <Text className={styles.title}>
              {activeTab !== "detail" ? "Company Details" : "Account Details"}
            </Text>
          </Flex>
        </Box>
        <SettingsActionButtons
          activeTab={activeTab}
          handleReset={handleReset}
          handleSubmit={handleSubmit}
          isUserSettingsUpdating={isUserSettingsUpdating}
          isCompanySettingsUpdating={isCompanySettingsUpdating}
          isUserSettingUpdating={isUserSettingUpdating}
          isCompanyLoadingSetting={isCompanyLoadingSetting}
          md={md}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
        />
      </Flex>
      <Box mt={30}>
        <Tabs variant="none" value={activeTab} onChange={setActiveTab}>
          <Tabs.List>
            <Tabs.Tab value="detail" className="text-wh'">My details</Tabs.Tab>
            {user?.isSignatoryUser && (
              <>
                <Tabs.Tab value="companyDetails">Company Details</Tabs.Tab>
                <Tabs.Tab value="billing">Billing</Tabs.Tab>
                <Tabs.Tab value="seller">Seller Account</Tabs.Tab>
                {/* <Tabs.Tab value="notification">Notification</Tabs.Tab> */}
              </>
            )}
          </Tabs.List>
          <Tabs.Panel value="detail">
            <SimpleGrid
              cols={{ base: 1, md: 2 }}
              spacing="xl"
              verticalSpacing={60}
              className="w-2/3"
            >
              <TextInput
                h={50}
                label="Name"
                placeholder="John Doe"
                disabled={!isEditing}
                {...form.getInputProps("name")}
                styles={{
                  input: {
                    background:"#1A1A1B",
                    border: "1px solid #4b4b4b",
                    color:"white",
                    padding: "12px 16px",
                  },
                  label: {
                    color: "white",
                    fontWeight: 600,
                    fontSize: "15px",
                    marginBottom: "8px",
                  },
                }}
              />
              <TextInput
                h={50}
                label="Email"
                type="email"
                disabled={!isEditing}
                placeholder="Enter your email here..."
                {...form.getInputProps("email")}
                styles={{
                  input: {
                    background:"#1A1A1B",
                    border: "1px solid #4b4b4b",
                    color:"white",
                    padding: "12px 16px",
                  },
                  label: {
                    color: "white",
                    fontWeight: 600,
                    fontSize: "15px",
                    marginBottom: "8px",
                  },
                }}
              />
              <TextInput
                h={50}
                label="Role"
                placeholder="Admin"
                disabled
                {...form.getInputProps("userRole")}
                styles={{
                  input: {
                    background:"#1A1A1B",
                    border: "1px solid #4b4b4b",
                    color:"white",
                    padding: "12px 16px",
                  },
                  label: {
                    color: "white",
                    fontWeight: 600,
                    fontSize: "15px",
                    marginBottom: "8px",
                  },
                }}
              />
            </SimpleGrid>
            <Button
              variant="alert-red"
              mt={50}
              onClick={handleDelete}
              loading={isDeleteUserLoading}
            >
              Delete account
            </Button>
          </Tabs.Panel>
          <Tabs.Panel value="companyDetails">
            <SimpleGrid
              cols={{ base: 1, md: 2 }}
              spacing="xl"
              verticalSpacing={60}
              className="w-3/4"
            >
              <TextInput
                h={50}
                label="Company Name"
                placeholder="Company Name"
                disabled={!isEditing}
                {...form.getInputProps("companyName")}
                styles={{
                  input: {
                    border: "none",
                    padding: "12px 16px",
                  },
                  label: {
                    color: "#383838",
                    fontWeight: 600,
                    fontSize: "15px",
                    marginBottom: "8px",
                  },
                }}
              />
              <TextInput
                h={50}
                label="Company Website"
                placeholder="company Website"
                disabled={!isEditing}
                {...form.getInputProps("companyWebsite")}
                styles={{
                  input: {
                    border: "none",
                    padding: "12px 16px",
                  },
                  label: {
                    color: "#383838",
                    fontWeight: 600,
                    fontSize: "15px",
                    marginBottom: "8px",
                  },
                }}
              />
              <TextInput
                h={50}
                label="Phone Number"
                placeholder="Phone Number"
                disabled={!isEditing}
                {...form.getInputProps("phoneNumber")}
                styles={{
                  input: {
                    border: "none",
                    padding: "12px 16px",
                  },
                  label: {
                    color: "#383838",
                    fontWeight: 600,
                    fontSize: "15px",
                    marginBottom: "8px",
                  },
                }}
              />
              <CopyInput
                defaultValue={`${window.location.origin}/${user?.organization?._id}/login`}
                label="Invite Link"
                placeholder="Type something..."
                styles={{
                  input: {
                    border: "none",
                    padding: "12px 16px",
                  },
                  label: {
                    color: "#383838",
                    fontWeight: 600,
                    fontSize: "15px",
                    marginBottom: "8px",
                  },
                }}
              />
            </SimpleGrid>
          </Tabs.Panel>
          <Tabs.Panel value="billing">
            <Box className="w-[40%] space-y-6">
              <Flex justify="space-between" align="center">
                <Text fw={500} size="sm">
                  Account Type
                </Text>
                <Flex align="center" gap="md">
                  {user?.organization?.subscriptionStatus !== "active" ? (
                    <Button
                      variant="filled"
                      className="!bg-[var(--primaryBlue)]"
                      onClick={() => setIsUpgradeModalOpen(true)}
                    >
                      Upgrade
                    </Button>
                  ) : (
                    <Button
                      variant="filled"
                      className="!bg-[var(--primaryBlue)]"
                      onClick={() => setIsUpgradeModalOpen(true)}
                    >
                      Business Premium
                    </Button>
                  )}
                </Flex>
              </Flex>

              {/* <Flex justify="space-between" align="center">
                <Text fw={500} size="sm">
                  Subscription Renewal
                </Text>
                <Text>{billingForm.values.subscriptionRenewal}</Text>
              </Flex> */}

              {user?.organization?.subscriptionStatus !== "active" ? (
                <></>
              ) : (
                <Flex justify="space-between" align="center">
                  <Text fw={500} size="sm">
                    Update User
                  </Text>
                  <Button
                    variant="subtle"
                    color="blue"
                    onClick={() => setIsUpdateUserModalOpen(true)}
                  >
                    Update User Count
                  </Button>
                </Flex>
              )}

              <Flex justify="space-between" align="center">
                <Text fw={500} size="sm">
                  Invoices
                </Text>
                <Button
                  variant="subtle"
                  color="blue"
                  onClick={() => setIsInvoiceModalOpen(true)}
                >
                  View Invoices
                </Button>
              </Flex>

              <Box className="flex w-full justify-between">
                <Text fw={500} size="sm" mb={10}>
                  Billing Email
                </Text>
                <Flex gap="md" align="center">
                  <TextInput
                    placeholder="Enter billing email"
                    type="email"
                    {...form.getInputProps("email")}
                    styles={{
                      input: {
                        border: "none",
                        padding: "12px 16px",
                      },
                      label: {
                        color: "#383838",
                        fontWeight: 600,
                        fontSize: "15px",
                        marginBottom: "8px",
                      },
                    }}
                  />
                </Flex>
              </Box>
            </Box>
            <PlansModal user={user} />
            <InvoiceModal />
            <UpdateUsersModal
              isOpen={isUpdateUserModalOpen}
              onClose={() => setIsUpdateUserModalOpen(false)}
              currentUsers={currentUser}
              organizationId={user?.organization?._id}
            />
          </Tabs.Panel>
          <Tabs.Panel value="seller" className="p-6 w-3/4">
            <Stack spacing="xl">
              <Group position="apart">
                <Group spacing="md">
                  <Text size="lg" fw={500}>
                    Stripe Account Setup
                  </Text>
                  <Badge
                    className={`${
                      user?.organization?.stripeAccountStatus === "active"
                        ? "bg-[#7EE54D36] text-[#16AA25]"
                        : "bg-[#EFA43326] text-[#EFA433]"
                    } px-3 py-0.5 rounded-full flex items-center gap-1.5`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        user?.organization?.stripeAccountStatus === "active"
                          ? "bg-[#7EE54D36]"
                          : "bg-[#EFA43326] "
                      }`}
                    />
                    {user?.organization?.stripeAccountStatus === "active"
                      ? "Connected"
                      : "Pending"}
                  </Badge>
                </Group>
              </Group>

              <Text className="text-primaryText text-sm">
                To start accepting payments, you'll need to complete your Stripe
                account setup. This includes providing business details and
                banking information.
              </Text>

              <form onSubmit={handleStripeSubmit} className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <TextInput
                      label={
                        <Group spacing={4} className="my-4">
                          <Text span size="sm">
                            Publishable Key
                          </Text>
                          <Text span className="text-red-500">
                            *
                          </Text>
                          <Tooltip label="Your Stripe publishable key starts with 'pk_'">
                            <IconInfoCircle
                              size={16}
                              className="text-gray-400"
                            />
                          </Tooltip>
                        </Group>
                      }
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
                      placeholder="pk_key"
                      {...stripeForm.getInputProps("publishableKey")}
                    />
                  </div>

                  <div className="space-y-2">
                    <PasswordInput
                      label={
                        <Group spacing={4} className="my-4">
                          <Text span size="sm">
                            Secret Key
                          </Text>
                          <Text span className="text-red-500">
                            *
                          </Text>
                          <Tooltip label="Your Stripe secret key starts with 'sk_'">
                            <IconInfoCircle
                              size={16}
                              className="text-gray-400"
                            />
                          </Tooltip>
                        </Group>
                      }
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
                      placeholder="sk_key"
                      {...stripeForm.getInputProps("secretKey")}
                    />
                  </div>
                </div>

                <Group position="apart">
                  <Button
                    variant="subtle"
                    onClick={() => stripeForm.reset()}
                    disabled={
                      user?.organization?.stripeAccountStatus === "active"
                    }
                  >
                    Clear
                  </Button>
                  <Button
                    type="submit"
                    className={`${
                      user?.organization?.stripeAccountStatus === "active"
                        ? "bg-gray-400 cursor-not-allowed"
                        : "!bg-[var(--primaryBlue)] hover:bg-[#7B2CBF]/90"
                    } text-white`}
                    leftSection={<IconBrandStripe size={20} />}
                    loading={connectStripeLoading || updateStripeLoading}
                    disabled={
                      user?.organization?.stripeAccountStatus === "active"
                    }
                  >
                    {user?.organization?.stripeAccountStatus === "active"
                      ? "Account Connected"
                      : "Connect Stripe"}
                  </Button>
                </Group>
              </form>
            </Stack>
          </Tabs.Panel>
          {/* <Tabs.Panel value="notification">
            <Box className="w-1/3 flex justify-between">
              <Text size="lg" fw={500}>
                Notifications
              </Text>
              <Switch
                labelPosition="left"
                onLabel="On"
                offLabel="Off"
                disabled={isUserNotificationSettingUpdating}
                size="md"
                checked={user?.isNotificationEnabled}
                onChange={(event) =>
                  updateNotificationSetting(event.target.checked)
                }
              />
            </Box>
          </Tabs.Panel> */}
        </Tabs>
      </Box>
    </Box>
  );
};

export default Settings;
