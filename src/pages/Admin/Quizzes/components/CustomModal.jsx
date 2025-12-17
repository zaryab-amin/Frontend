import React from "react";
import { Modal, Button, Group, Text } from "@mantine/core";
import { IconCheck, IconTrash } from "@tabler/icons-react";

const MODAL_TYPES = {
  DELETE: "delete",
  PUBLISH: "publish",
};

const MODAL_CONFIGS = {
  [MODAL_TYPES.DELETE]: {
    title: "Delete Confirmation",
    description:
      "Do you really want to delete this question?\nThis process cannot be undone",
    icon: IconTrash,
    iconColor: "#F93055",
    iconBgColor: "rgba(249, 48, 85, 0.1)",
    primaryButton: {
      text: "Delete",
      className: "bg-[#F93055] hover:bg-[#e01b3f]",
    },
    secondaryButton: {
      text: "Cancel",
    },
  },
  [MODAL_TYPES.PUBLISH]: {
    title: "Publish Quiz",
    description:
      "You can either publish quiz immediately or save it to publish later, and it will appear in your template quizzes.",
    icon: IconCheck,
    iconColor: "#52B749",
    iconBgColor: "rgba(82, 183, 73, 0.1)",
    primaryButton: {
      text: "Save & Publish",
      className: "bg-[#673AB7] hover:bg-[#5c34a4]",
    },
    secondaryButton: {
      text: "Save as template",
    },
  },
};

const CustomModal = ({
  type = MODAL_TYPES.DELETE,
  isOpen,
  onClose,
  onPrimaryAction,
  onSecondaryAction,
  isLoading = false,
  title,
  description,
  primaryButtonText,
  secondaryButtonText,
}) => {
  const config = MODAL_CONFIGS[type];
  const Icon = config.icon;

  return (
    <Modal
      opened={isOpen}
      onClose={onClose}
      centered
      withCloseButton={false}
      size="sm"
      padding={0}
      overlayProps={{ color: "rgba(0, 0, 0, 0.6)", opacity: 0.6 }}
      classNames={{
        content: "rounded-2xl bg-white shadow-xl p-6",
        body: "p-0",
      }}
      styles={{
        root: {
          backgroundColor: "#1e1e1e",
        },
        inner: {
          // backgroundColor: "#1e1e1e",
          borderRadius: "8px",
        },
        body: {
          backgroundColor: "#1A1A1B", // ✅ dark body
          color: "#fff",
          padding: "20px",
          minHeight: "100%",          // ✅ make body fill content area
        },
        content: {
          backgroundColor: "#1A1A1B", // ✅ dark content
          padding: 0,
          width: "90vw",
          maxWidth: "1100px",
          maxHeight: "90vh",
          overflowY: "auto",
        },
      }}
    >
      <div className="rounded-[28.793px] p-8 flex flex-col items-center gap-5">
        {/* Icon Container */}
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center ${
            type === MODAL_TYPES.DELETE
              ? "bg-[rgba(249,48,85,0.1)]"
              : "bg-[rgba(82,183,73,0.1)] border-4 border-[rgba(82,183,73,0.2)]"
          }`}
        >
          <Icon
            size={24}
            style={{
              color: config.iconColor,
              strokeWidth: type === MODAL_TYPES.PUBLISH ? 3 : 1.5,
            }}
          />
        </div>

        {/* Content */}
        <div className="text-center max-w-[320px]">
          <h3 className="font-semibold text-xl mb-3">
            {title || config.title}
          </h3>

          <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line">
            {description || config.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-3 w-full">
          {type === MODAL_TYPES.PUBLISH ? (
            <>
              <Button
                variant="subtle"
                radius="xl"
                size="md"
                onClick={onSecondaryAction}
                disabled={isLoading}
                className="min-w-[140px] h-10 border border-gray-200 bg-white hover:bg-gray-50 text-gray-600"
              >
                {secondaryButtonText || config.secondaryButton.text}
              </Button>
              <Button
                variant="filled"
                radius="xl"
                size="md"
                loading={isLoading}
                onClick={onPrimaryAction}
                className={`min-w-[140px] h-10 ${config.primaryButton.className}`}
              >
                {primaryButtonText || config.primaryButton.text}
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="filled"
                radius="xl"
                size="md"
                loading={isLoading}
                onClick={onPrimaryAction}
                className={`min-w-[100px] ${config.primaryButton.className}`}
              >
                {primaryButtonText || config.primaryButton.text}
              </Button>
              <Button
                variant="subtle"
                radius="xl"
                size="md"
                onClick={onSecondaryAction}
                disabled={isLoading}
                className="min-w-[100px] text-gray-600 hover:bg-transparent hover:text-gray-700"
              >
                {secondaryButtonText || config.secondaryButton.text}
              </Button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
};

// Export the component and types
export { CustomModal, MODAL_TYPES };
