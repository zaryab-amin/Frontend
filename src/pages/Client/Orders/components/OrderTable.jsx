import {
  Table,
  Group,
  Pagination,
  Text,
  Select,
  Image,
  Center,
  Loader,
  Button,
} from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Wallet } from "../../../../utils/SvgIcons";
import dayjs from "dayjs";
import { useAcademyStore } from "../../../../store/useStore";
import { isPrescientAsset, isPrescientOrganization } from "../../../../utils";
import { Calendar } from "../../../../utils/SvgIcons";

export default function OrdersTable({
  data,
  showPagination = true,
  columns = [
    "purchaseType",
    "totalValue",
    "amountReceived",
    "courseName",
    "commission",
    "username",
    "organization",
    "dateOfPurchase",
    "actions",
  ],
  activePage = 1,
  setActivePage,
  invoiceType,
  metaData,
  isLoading,
}) {
  const [invoiceData, setInvoiceData] = useState([]);
  const { user } = useAcademyStore();

  useEffect(() => {
    setInvoiceData(data || []);
  }, [data]);

  const totalPages = Math.ceil(metaData?.total / (metaData?.perPage || 10));

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const rows = invoiceData?.map((invoice, index) => (
    <>
      <Table.Tr
        key={invoice?._id}
        className="border-b-[1px] border-[#4b4b4b] last:border-none hover:bg-[#3a3a3a]"
      >
        {columns.includes("courseName") && (
          <Table.Td className="py-4">
            <Group justify="start" gap={4}>
              <Text className="text-gray-400 text-[15px] font-medium text-left">
                {invoice?.purchaseType === "subscription"
                  ? `Subscription purchased for ${invoice?.numberOfUsers} users`
                  : invoice?.course?.courseName || invoice?.quiz?.name}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("username") && (
          <Table.Td className="py-4 px-6">
            <Group gap={4}>
              <div>
                <Text weight={600} className="text-[15px] text-white">
                  {invoice?.organizationId?.signatoryUser?.name ||
                    invoice?.user?.name}
                </Text>
                <Text size="md" className="text-gray-300">
                  {invoice?.organizationId?.signatoryUser?.email ||
                    invoice?.user?.email}
                </Text>
              </div>
            </Group>
          </Table.Td>
        )}

        {columns.includes("totalValue") &&
          !isPrescientOrganization(user) &&
          ["all", "courses", "quizzes", "commission"].includes(invoiceType) && (
            <Table.Td className="py-4">
              <Group justify="center" gap={4}>
                <Wallet />
                <Text className="text-gray-400 text-[15px] font-medium">
                  ${invoice?.amount}
                </Text>
              </Group>
            </Table.Td>
          )}
        {columns.includes("amountReceived") && (
          <Table.Td className="py-4">
            <Group justify="center" gap={4}>
                <Wallet />
              <Text className="text-gray-400 text-[15px] font-medium">
                $
                {invoiceType === "commission"
                  ? invoice?.commission || invoice?.platformFee
                  : invoiceType === "all" &&
                    !isPrescientOrganization(user) &&
                    invoice?.purchaseType === "subscription"
                  ? 0
                  : invoice?.organizationAmount || invoice?.amount}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("purchaseType") && (
          <Table.Td className="py-4 px-6">
            <Group>
              <Text className="text-[15px] text-white capitalize">
                {invoice?.purchaseType || "Subscription"}
              </Text>
            </Group>
          </Table.Td>
        )}

        {columns.includes("organization") && isPrescientOrganization(user) && (
          <Table.Td className="py-4 px-6">
            <Group gap={4}>
              <Text className="text-gray-400 text-[15px] font-medium">
                {invoice?.organizationId?.name || invoice?.organization?.name}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("dateOfPurchase") && (
          <Table.Td className="py-4 px-6">
            <Group gap={4}>
              <Calendar style={{ color: "#d1d5db" }} />
              <Text className="text-gray-400 text-[15px] font-medium">
                {dayjs(invoice?.createdAt).format("MMM DD, YYYY")}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("actions") && (
          <Table.Td className="py-4 px-6">
            <Group spacing={6}>
              <Button
                variant="subtle"
                color="gray"
                px={0}
                component="a"
                href={
                  ["all", "courses", "quizzes", "commission"].includes(
                    invoiceType
                  )
                    ? isPrescientOrganization(user)
                      ? invoice?.organizationInvoiceUrl || invoice?.invoice_pdf
                      : invoice?.organizationInvoiceUrl || invoice?.invoice_pdf
                    : invoice?.invoice_pdf
                }
                target="_blank"
              >
                View
              </Button>
            </Group>
          </Table.Td>
        )}
      </Table.Tr>
      {index < invoiceData?.length - 1 && (
        <Table.Tr>
          <td colSpan="6">
            <div className="border-t border-dashed border-[#4b4b4b]" />
          </td>
        </Table.Tr>
      )}
    </>
  ));

  return (
    <div className="rounded-2xl p-1 lg:p-4 bg-[var(--bgGrey)]">
      <div className="overflow-auto w-full custom-scrollbar">
        {isLoading ? (
          <Center style={{ height: "100vh", backgroundColor: "#1A1A1B" }}>
            <Loader color="#d1d5db" />
          </Center>
        ) : (
          <Table
            verticalSpacing="sm"
            highlightOnHover
            className="border-separate w-full"
            style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
          >
            <Table.Thead className="bg-[#3a3a3a] rounded-2xl">
              <Table.Tr>
                {columns.includes("courseName") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm rounded-l-2xl">
                    Title
                  </Table.Th>
                )}
                {columns.includes("username") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Username
                  </Table.Th>
                )}
                {columns.includes("totalValue") &&
                  !isPrescientOrganization(user) &&
                  ["all", "courses", "quizzes", "commission"].includes(
                    invoiceType
                  ) && (
                    <Table.Th className="px-6 py-3 text-center text-gray-300 font-medium text-sm">
                      Total Value
                    </Table.Th>
                  )}
                {columns.includes("amountReceived") && (
                  <Table.Th className="px-6 py-3 text-center text-gray-300 font-medium text-sm">
                    {invoiceType === "all" && isPrescientOrganization(user)
                      ? "Total Value"
                      : invoiceType === "subscription" &&
                        !isPrescientOrganization(user)
                      ? "Amount Paid"
                      : "Amount Received"}
                  </Table.Th>
                )}
                {columns.includes("purchaseType") && (
                  <Table.Th className="px-6 py-3 text-center text-gray-300 font-medium text-sm">
                    Purchase Type
                  </Table.Th>
                )}
                {columns.includes("organization") &&
                  isPrescientOrganization(user) && (
                    <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                      Organization
                    </Table.Th>
                  )}
                {columns.includes("dateOfPurchase") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Purchased At
                  </Table.Th>
                )}
                {columns.includes("actions") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm rounded-r-2xl">
                    Actions
                  </Table.Th>
                )}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        )}
      </div>

      {showPagination && (
        <Group
          position="apart"
          mt="md"
          className="flex justify-between items-center"
        >
          <div className="flex items-center">
            <Text size="sm" ml="xs" className="text-gray-300">
              Page
            </Text>
            <Select
              value={activePage.toString()}
              allowDeselect={false}
              onChange={(value) => handlePageChange(Number(value))}
              data={Array.from({ length: totalPages }, (_, index) => ({
                value: (index + 1).toString(),
                label: (index + 1).toString(),
              }))}
              className="w-[60px]"
              styles={{
                input: {
                  backgroundColor: "#1A1A1B",
                  color: "#fff",
                  border: "1px solid #4b4b4b",
                  "&[data-active]": {
                    backgroundColor: "red",
                    color: "white",
                  },
                },
                dropdown: {
                  backgroundColor: "#1A1A1B",
                  border: "1px solid #4b4b4b",
                },
                option: {
                  color: "#fff",
                  "&[data-hovered]": {
                    backgroundColor: "#333333",
                  },
                  "&[data-checked]": {
                    backgroundColor: "#427A8A",
                    color: "#fff",
                  },
                },
            }}
            />
            <Text size="sm" ml="xs" className="text-gray-300">
              of {totalPages}
            </Text>
          </div>

          <Pagination
            total={totalPages}
            page={activePage}
            onChange={handlePageChange}
            withEdges
            className="flex justify-center items-center"
            radius="md"
          />
        </Group>
      )}
    </div>
  );
}
