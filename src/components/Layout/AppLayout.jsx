import { useEffect, useState } from "react";
import { AppShell, Box, Loader, Text } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { Outlet, useNavigate } from "react-router-dom";
import TopBar from "../TopBar";
import Sidebar from "../Sidebar";
import VerificationModal from "../VerificationModal";
import { API_URL } from "../../config";
import useGetAPI from "../../hooks/useGet";

function AppLayout() {
  const [opened, { toggle, close }] = useDisclosure(true); // default open on desktop
  const lg = useMediaQuery("(min-width: 1100px)");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const {
    data: saasData,
    error: saasError,
    isLoading: saasLoading,
    isError: saasIsError,
    refetch: refetchSaasStatus,
  } = useGetAPI(`${API_URL}/auth/saas`);

  useEffect(() => {
    if (saasIsError) {
      if (saasError?.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error("Failed to fetch SaaS status:", saasError);
      }
    }
  }, [saasIsError, saasError, navigate]);

  useEffect(() => {
    if (saasData?.success) {
      setShowModal(!saasData.hasAcceptedSaasAgreement);
    }
  }, [saasData]);

  const handleAcceptSuccess = () => {
    setShowModal(false);
    if (typeof refetchSaasStatus === 'function') {
      refetchSaasStatus();
    }
  };

  if (saasLoading) {
    return (
      <Box style={{ display: "grid", placeItems: "center", height: "100vh", backgroundColor: "#1a1a1a" }}>
        <Loader size="xl" color="white" />
      </Box>
    );
  }

  return (
    <>
      {showModal && (
        <VerificationModal
          opened={true}
          onClose={() => setShowModal(false)}
          onAccept={handleAcceptSuccess}
        />
      )}

      <AppShell
  layout="alt"
  navbar={{
    width: 300,
    breakpoint: "sm",
    collapsed: { desktop: !opened, mobile: !opened }, // both desktop + mobile collapse
  }}
  padding="md"
>
  <AppShell.Navbar withBorder={false} p="0" className="bg-[#101012]">
  <Sidebar sidebarOpened={opened} toggleSidebar={toggle} />
  </AppShell.Navbar>

  <AppShell.Main className="rounded-3xl bg-[#101012] text-white">
    <Box className="p-4 bg-[#121416] rounded-3xl">
                    <Text className="text-white text-lg font-medium mb-4">
                wAI Industries Products Portal
              </Text>
      <Outlet />
    </Box>
  </AppShell.Main>
</AppShell>
    </>
  );
}

export default AppLayout;