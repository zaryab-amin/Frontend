// Toast.tsx (Wrapper for Mantine Notifications)
import { Notifications, notifications } from "@mantine/notifications";
import { IconCheck, IconX } from "@tabler/icons-react";

export const showSuccessNotification = (message) => {
  notifications.show({
    title: "Success",
    message,
    color: "green",
    icon: <IconCheck />,
  });
};

export const showErrorNotification = (message) => {
  notifications.show({
    title: "Error",
    message,
    color: "red",
    icon: <IconX />,
  });
  return <Notifications />;
};
