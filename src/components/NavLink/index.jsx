import { Box, Flex, Indicator, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { NavLink } from "react-router-dom";

const NavLinks = ({ item, notification }) => {
  const lg = useMediaQuery("(min-width: 1100px)");
  return (
    <NavLink to={item.link}>
      {({ isActive }) => (
        <Box
          className={`group flex items-center justify-between text-sm font-medium text-gray-300 px-4 py-2.5 my-3 rounded-3xl transition-colors 
            hover:bg-[#EEF2FF] 
            ${isActive ? "!text-[#171818] bg-[#EEF2FF]" : ""}
          `}
          key={item.label}
        >
          <Flex align="center" gap={10}>
            <item.icon
              className={`w-6 h-6 mr-2 transition-colors 
                ${
                  isActive
                    ? "text-[#171818]"
                    : "text-[#FFFFFF] group-hover:text-[#171818]"
                }
              `}
              stroke={1.5}
            />
            <Text
              size={lg ? "16px" : "12px"}
              fw={500}
              className={`transition-colors 
                ${
                  isActive
                    ? "text-[#171818]"
                    : "text-[#FFFFFF] group-hover:text-[#171818]"
                }
              `}
            >
              {item.label}
            </Text>
          </Flex>
          {notification && item?.link === "/admin-orders" ? (
            <Indicator
              inline
              label={notification}
              size={20}
              color="gray"
              style={{ backgroundColor: "#ffffff", color: "#1a1a1a" }}
            />
          ) : null}
        </Box>
      )}
    </NavLink>
  );
};

export default NavLinks;