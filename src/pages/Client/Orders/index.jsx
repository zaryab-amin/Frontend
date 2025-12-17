import { Flex, Text, Select, Box, TextInput, Card } from "@mantine/core";
import { IconChevronDown, IconSearch } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import OrdersTable from "./components/OrderTable";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import { isPrescientOrganization } from "../../../utils";
import { useAcademyStore } from "../../../store/useStore";

const Orders = () => {
  const invoiceTypeMapping = {
    all: "All invoices",
    courses: "Course invoices",
    quizzes: "Quiz invoices",
    subscription: "User subscription invoices",
    commission: "Commission invoices",
  };

  const { user, notificationsCount, setNotificationsCount } = useAcademyStore();

  const invoiceFiltersData = [
    { value: "all", label: "All invoices" },
    { value: "courses", label: "Course invoices" },
    { value: "quizzes", label: "Quiz invoices" },
    { value: "subscription", label: "User subscription invoices" },
  ];

  const [invoiceType, setInvoiceType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePage, setActivePage] = useState(1);

  useEffect(() => {
    if (notificationsCount) {
      api
        .post(`${API_URL}/notifications/mark-all-as-read`)
        .then(() => {
          setNotificationsCount(0);
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, []);

  const {
    data: invoiceData,
    isFetching: isInvoiceFetching,
  } = useQuery({
    queryKey: ["get-invoices", invoiceType, searchQuery, activePage],
    queryFn: async () => {
      try {
        const query = [`search=${searchQuery}`];
        const queryString = query.join("&");

        if (invoiceType === "all") {
          const res = await api.get(
            `${API_URL}/invoice/all?page=${activePage}&${queryString}`
          );
          const data = res?.data;
          return data;
        }

        if (invoiceType === "courses") {
          const res = await api.get(
            `${API_URL}/course-invoice?purchaseType=Course&page=${activePage}&${queryString}`
          );
          const data = res?.data;
          return data;
        }

        if (invoiceType === "quizzes") {
          const res = await api.get(
            `${API_URL}/course-invoice?purchaseType=Quiz&page=${activePage}&${queryString}`
          );
          const data = res?.data;
          return data;
        }

        if (invoiceType === "subscription") {
          const res = await api.get(
            `${API_URL}/invoice?page=${activePage}&${queryString}`
          );
          const data = res?.data;
          return data;
        }

        if (invoiceType === "commission") {
          const res = await api.get(
            `${API_URL}/course-invoice/commission?page=${activePage}&${queryString}`
          );
          const data = res?.data;
          return data;
        }

        return [];
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  return (
    <Card
      p="lg"
      className="mt-8 bg-[var(--bgGrey)] rounded-2xl"
    >
      <Flex mt={20} align="center" justify="space-between">
        <Text className="text-white text-[14px] lg:text-[22px] font-semibold w-full">
          {invoiceTypeMapping[invoiceType]}
        </Text>
        <Flex align="center" gap={10}>
          <TextInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftSection={<IconSearch size={18} color="#d1d5db" />}
            placeholder="Search..."
            variant="unstyled"
            radius="xl"
            size="sm"
            style={{width:"250px"}}
            className="rounded-2xl h-[45px]"
          />
          <Select
            rightSection={<IconChevronDown size={16} color="#d1d5db" />}
            className="h-12"
            classNames={{
              input:
                "h-full text-sm text-white font-semibold w-full sm:w-auto md:min-w-[200px] bg-black border border-[#4b4b4b] focus:border-[#427A8A] focus:outline-none",
              dropdown: "mt-1 text-sm pb-2 box-border",
              item: "text-sm px-2 py-2 hover:bg-[#333333]",
            }}
            
            withinPortal={false}
            allowDeselect={false}
            data={[
              ...invoiceFiltersData,
              ...(isPrescientOrganization(user)
                ? [{ value: "commission", label: "Commission invoices" }]
                : []),
            ]}
            value={invoiceType}
            onChange={setInvoiceType}
          />
        </Flex>
      </Flex>
      <Box my={20}>
        <OrdersTable
          data={invoiceData?.data}
          showPagination={true}
          activePage={activePage}
          setActivePage={setActivePage}
          invoiceType={invoiceType}
          metaData={invoiceData?.meta}
          isLoading={isInvoiceFetching}
          darkMode={true}
        />
      </Box>
    </Card>
  );
};

export default Orders;