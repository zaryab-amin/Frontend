import { Link, useNavigate } from "react-router-dom";
import { Avatar, Box, Flex, Menu, Text } from "@mantine/core";
import {
  IconAdjustments,
  IconChevronDown,
  IconLogout2,
} from "@tabler/icons-react";
import { useAcademyStore } from "../../store/useStore";
import { clearCookie } from "../../utils/tokenUtils";
import React from "react";

interface UserMenuProps {
  showName?: boolean;
  size?: "sm" | "md" | "lg";
}

const UserMenu: React.FC<UserMenuProps> = ({ showName = true, size = "md" }) => {
  const navigate = useNavigate();
  const { clearAuth, user } = useAcademyStore();

  const handleLogout = () => {
    clearCookie("token");
    clearAuth();
    navigate("/");
  };

  const avatarSize = size === "sm" ? 36 : size === "lg" ? 56 : 48;

  return (
    <Menu withArrow position="bottom-end" shadow="md">
      <Menu.Target>
        <Flex className="cursor-pointer" align="center" gap={8}>
          <Avatar
            src={user?.avatar || ""}
            alt={user?.name || "User"}
            h={avatarSize}
            w={avatarSize}
          />
          {showName && (
            <Box>
              <Text c="white" size="sm" fw={600}>
                {user?.name || "User"}
              </Text>
              <Text c="#d1d5db" size="xs" fw={500}>
                {user?.organization?.name ||
                  (user?.role
                    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                    : "")}
              </Text>
            </Box>
          )}
          <IconChevronDown color="white" size={16} />
        </Flex>
      </Menu.Target>

      <Menu.Dropdown
        className="rounded-[15px] p-[15px] w-[110%] bg-[#1A1A1B] text-white"
      >
        <Menu.Item component={Link} to="/settings" key="profile">
          <Flex align="center" gap={8}>
            <IconAdjustments className="text-white w-[18px]" />
            <Text className="text-white text-base">Profile Settings</Text>
          </Flex>
        </Menu.Item>

        <Menu.Item key="logout" onClick={handleLogout}>
          <Flex align="center" gap={8}>
            <IconLogout2 className="text-white w-[18px]" />
            <Text className="text-white text-base">Sign Out</Text>
          </Flex>
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default UserMenu;
