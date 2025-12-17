import { useAcademyStore } from "../../store/useStore";
import { Link, useNavigate } from "react-router-dom";
import { Avatar, Box, Button, Flex, Menu, Text, Title } from "@mantine/core";
import {
  IconAdjustments,
  IconChevronDown,
  IconLogout2,
  IconQuestionMark,
} from "@tabler/icons-react";
import styles from "./style.module.css";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { clearCookie } from "../../utils/tokenUtils";
import CustomerSupportPopUp from "../CustomerSupportPopup/CustomerSupport";

export default function TopBar() {
  const navigate = useNavigate();
  const { clearAuth, user } = useAcademyStore();
  const lg = useMediaQuery("(min-width: 1100px)");
  const md = useMediaQuery("(min-width: 900px)");
  const sm = useMediaQuery("(min-width: 500px)");
  const xs = useMediaQuery("(min-width: 350px)");

  const handleLogout = () => {
    clearCookie("token");
    clearAuth();
    navigate("/");
  };

  const getHeadingForRoutes = () => {
    const pathname = window.location.pathname?.split("/")?.[1];
    const routeMessageMapping = {
      home: `Welcome back 👋`,
      "request-course": "Request course",
      // "market-place": "Marketplace",
      courses: "Courses",
      course: "Courses",
      quizzes: "Quizzes",
      certificates: "Certificates",
      settings: "Settings",
    };

    return routeMessageMapping[pathname] || `Welcome back, 👋`;
  };


  const [opened, { open, close }] = useDisclosure(false);

  return (
    <Flex
      w="100%"
      align="center"
      justify="space-between"
      className="bg-[#121416] py-3 rounded-[16px] mt-10"
    >
      <Title
        size={lg ? "26px" : xs ? "18px" : "15px"}
        fw={600}
        c="white"
      >
        {getHeadingForRoutes()}
      </Title>
      <Flex align="center" gap={20}>


        {/* <Menu withArrow>
          <Menu.Target>
            <Flex className="cursor-pointer" align="center" gap={5}>
              <Avatar
                src={user?.avatar}
                alt="it's me"
                h={lg ? 48 : xs ? 40 : 28}
                w={lg ? 48 : xs ? 40 : 28}
              />
              {md ? (
                <Box>
                  <Text c="white" size={lg ? "16px" : "12px"} fw={600}>
                    {user?.name}
                  </Text>
                  {user?.organization?.name === null ? (
                    <Text
                      c="#d1d5db" // Light grey for secondary text
                      mt={5}
                      size={lg ? "14px" : "12px"}
                      fw={500}
                    >
                      {user?.role
                        ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                        : ""}
                    </Text>
                  ) : (
                    <Text
                      c="#d1d5db" // Light grey for secondary text
                      mt={5}
                      size={lg ? "14px" : "12px"}
                      fw={500}
                    >
                      {user?.organization?.name
                        ? user?.organization?.name.charAt(0).toUpperCase() +
                          user?.organization?.name.slice(1)
                        : ""}
                    </Text>
                  )}
                </Box>
              ) : (
                <></>
              )}
              {md ? <IconChevronDown color="white" /> : <></>}
            </Flex>
          </Menu.Target>
          <Menu.Dropdown
            className="rounded-[15px] p-[15px] w-[110%] bg-[var(--bgGrey)]"
            style={{ backgroundColor: "#1A1A1B", color: "#ffffff" }}
          >
            <Menu.Item component={Link} to="/settings" key="profile">
              <div className="flex space-x-2">
                <IconAdjustments className="text-white w-[18px]" />
                <Text className="text-white text-base">Profile Settings</Text>
              </div>
            </Menu.Item>
            <Menu.Item key="logout" onClick={handleLogout}>
              <div className="flex space-x-2">
                <IconLogout2 className="text-white w-[18px]" />
                <Text className="text-white text-base">Sign Out</Text>
              </div>
            </Menu.Item>
          </Menu.Dropdown>
        </Menu> */}
        {/* <UserMenu showName={md} size={lg ? "md" : "sm"} /> */}

      </Flex>
    </Flex>
  );
}
