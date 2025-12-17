import { ActionIcon, Box, Flex, Image, rem } from "@mantine/core";
import {
  IconHome,
  IconGitPullRequest,
  IconNotes,
  IconCertificate,
  IconUsers,
  IconBook2,
  IconBuilding,
  IconLayoutDashboard,
  IconShoppingCart,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
// import AcademyLogo from "../../assets/PSLogo.png";
import PlaceholderCompanyLogo from "../../assets/PlaceholderCompanyImg.png";
import NavLinks from "../NavLink";
import { useAcademyStore } from "../../store/useStore";
import { isPrescientOrganization } from "../../utils";
import Logo from "../../assets/Logo.png"
import UserMenu from "../UserMenu/UserMenu";

// const primaryUserLinksData = [
//   { link: "/home", label: "Overview", icon: IconHome },
// ];

// const primaryAdminLinksData = [
//   { link: "/admin-home", label: "Insight", icon: IconLayoutDashboard },
// ];

const secondaryUserLinksData = [
  { link: "/home", label: "Overview", icon: IconHome },
  { link: "/courses", label: "Courses", icon: IconNotes },
  { link: "/demo", label: "demo", icon: IconNotes },
  // { link: "/certificates", label: "Certificates", icon: IconCertificate },
];

// const secondaryAdminLinksData = [
//   { link: "/admin-users", label: "My Users", icon: IconUsers },
// ];

// const superAdminLinksData = [
//   { link: "/admin-organizations", label: "Organizations", icon: IconBuilding },
// ];

export default function Sidebar({ sidebarOpened, toggleSidebar }) {
  // Retrieve the user object from the store
  const { user, notificationsCount } = useAcademyStore();

  // Map primary and secondary links to NavLinks components
  // const primaryLinksForClient = primaryUserLinksData.map((item) => (
  //   <NavLinks key={item.label} item={item} />
  // ));

  // const primaryLinksForAdmin = primaryAdminLinksData.map((item) => (
  //   <NavLinks key={item.label} item={item} />
  // ));

  const secondaryLinksForClient = secondaryUserLinksData.map((item) => (
    <NavLinks key={item.label} item={item} />
  ));

  // const secondaryLinksForAdmin = secondaryAdminLinksData.map((item) => (
  //   <NavLinks key={item.label} item={item} notification={notificationsCount} />
  // ));

  // const superAdminLinks = superAdminLinksData.map((item) => (
  //   <NavLinks key={item.label} item={item} />
  // ));

  console.log(user?.notifications, "====>>> notificatins");

  return (
    <nav className="bg-[#121416] my-0 ml-5 mt-5 rounded-2xl text-white h-screen flex flex-col relative">
      
      <ActionIcon
        onClick={toggleSidebar}
        color="white"
        size="md"
        style={{
          position: "absolute",
          top: rem(70),
          right: rem(-10),
          zIndex: 10,
          background: "transparent",
          border: "1px solid white",
          borderRadius: "50%"
        }}
      >
        {sidebarOpened ? <IconChevronLeft size={18} /> : <IconChevronRight size={18} />}
      </ActionIcon>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto hide-scrollbar m-4 my-0 mt-16 bg-[#121416]"> {/* pt-16 for space */}
        <Flex mb={20} pb={8} gap={20} align="center">
          <Image
            src={Logo}
            className={`transition-all duration-300 ${sidebarOpened ? "h-12" : "h-10"}`}
            fallbackSrc={PlaceholderCompanyLogo}
          />
          {!sidebarOpened && <Box className="w-8" />} {/* spacing when collapsed */}
        </Flex>

        {/* Analytics */}
        {/* {sidebarOpened && (
          <Box className="flex items-center justify-between font-medium text-gray-300 px-4 mb-3">
            <p>Analytics</p>
          </Box>
        )}
        {primaryLinksForClient} */}

        {/* Admin Insight */}
        {(user?.role !== "user" && user?.organization?.planType !== "freemium") ||
          (isPrescientOrganization(user) && primaryLinksForAdmin)}

        {/* Menu */}
        
        {secondaryLinksForClient}

        {/* Admin Section */}
        {/* {user?.role !== "user" && (
          <>
            {sidebarOpened && (
              <Box className="flex items-center justify-between font-medium text-gray-300 px-4 mt-[10%] mb-3">
                <p>My Data</p>
              </Box>
            )}
            {secondaryLinksForAdmin}
          </>
        )} */}

        {/* Super Admin */}
        {isPrescientOrganization(user) && (
          <>
            <hr className="border-gray-700 my-3" />
            {superAdminLinks}
          </>
        )}
      </div>

      {/* Fixed User Menu */}
      <Box mt="auto" pt="md" className="border-t border-[#2a2a2a] px-4 py-3 bg-[#121416]">
        <UserMenu showName={sidebarOpened} size={sidebarOpened ? "sm" : "xs"} />
      </Box>
    </nav>
  );
}