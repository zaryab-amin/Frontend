import React from "react";
import { Flex, Button } from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";

const SettingsActionButtons = ({
  activeTab,
  handleReset,
  handleSubmit,
  isUserSettingsUpdating,
  isCompanySettingsUpdating,
  isUserSettingUpdating,
  isCompanyLoadingSetting,
  md,
  isEditing,
  setIsEditing,
}) => {
  const shouldShowButtons =
    activeTab === "detail" || activeTab === "companyDetails";

  if (!shouldShowButtons) {
    return null;
  }

  if (!isEditing) {
    return (
      <Flex mt={md ? -5 : 20} align="center" gap={10}>
        <Button leftSection={<IconEdit />} onClick={() => setIsEditing(true)}>
          Edit
        </Button>
      </Flex>
    );
  }

  return (
    <Flex mt={md ? -5 : 20} align="center" gap={10}>
      <Button
        variant="white"
        onClick={() => {
          handleReset();
          setIsEditing(false);
        }}
      >
        Cancel
      </Button>
      <Button
        onClick={() => {
          handleSubmit();
          setIsEditing(false);
        }}
        disabled={isUserSettingsUpdating || isCompanySettingsUpdating}
        loading={isUserSettingUpdating || isCompanyLoadingSetting}
        loaderProps={{ type: "dots" }}
      >
        Save
      </Button>
    </Flex>
  );
};

export default SettingsActionButtons;
