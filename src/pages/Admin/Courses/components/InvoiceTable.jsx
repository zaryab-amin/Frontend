import {
  Table,
  Group,
  Button,
  Pagination,
  Text,
  Avatar,
  Switch,
  Select,
  Image,
  Center,
  Loader,
} from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";

export default function InvoiceTable({
  data,
  showPagination = true,
  columns = [
    "name",
    "invoiceNumber",
    "invoiceDate",
    "amount",
    "platformFee",
    "actions",
  ],
  activePage = 1,
  setActivePage,
  metaData,
  isLoading,
}) {
  const [invoiceData, setInvoiceData] = useState([]); // State to hold active state updates

  useEffect(() => {
    if (data?.length) {
      setInvoiceData(data);
    }
  }, [data]);

  const totalPages = Math.ceil(metaData?.total / (metaData?.perPage || 10));

  // Handler for pagination change
  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    };
    return date.toLocaleString("en-US", options);
  };

  const handleViewDetails = (pdfUrl) => {
    // Open PDF in new tab using browser's PDF viewer
    window.open(pdfUrl, "_blank");
  };

  // Render rows based on the paginated data
  const rows = invoiceData?.map((invoice, index) => (
    <>
      <Table.Tr
        key={invoice?._id}
        className="border-b-[1px] border-gray-200 last:border-none"
      >
        {columns.includes("name") && (
          <Table.Td className="py-4 px-6">
            <Group>
              <div>
                <Text className="text-[15px] font-semibold text-primaryText">
                  {invoice?.user?.name}
                </Text>
                <Text className="text-textColor text-xs">
                  {invoice?.user?.email}
                </Text>
              </div>
            </Group>
          </Table.Td>
        )}

        {columns.includes("invoiceDate") && (
          <Table.Td className="py-4">
            <Group justify="center" gap={4}>
              <Text className="text-[#747474] text-[15px] font-medium">
                {formatDate(invoice?.createdAt)}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("amount") && (
          <Table.Td className="py-4">
            <Group justify="center" gap={4}>
              <Text className="text-[#747474] text-[15px] font-medium">
                ${invoice?.organizationAmount / 100}
              </Text>
            </Group>
          </Table.Td>
        )}

        {columns.includes("platformFee") && (
          <Table.Td className="py-4">
            <Group justify="center" gap={4}>
              <Text className="text-[#747474] text-[15px] font-medium">
                ${invoice?.platformFee / 100}
              </Text>
            </Group>
          </Table.Td>
        )}

        {columns.includes("actions") && (
          <Table.Td className="py-4 px-6">
            <Group spacing={6}>
              <Button
                variant="subtle"
                color="blue"
                compact
                onClick={() => {
                  const invoiceUrl =
                    invoice?.organizationInvoiceUrl ||
                    invoice?.platformInvoiceUrl;
                  if (invoiceUrl) {
                    handleViewDetails(invoiceUrl);
                  }
                }}
              >
                View Details
              </Button>
            </Group>
          </Table.Td>
        )}
      </Table.Tr>
      {index < invoiceData?.length - 1 && (
        <Table.Tr>
          <td colSpan="6">
            <div className="border-t border-dashed border-gray-300" />
          </td>
        </Table.Tr>
      )}
    </>
  ));

  return (
    <div className="rounded-2xl p-1 lg:p-4">
      <div className="overflow-auto w-full custom-scrollbar">
        {isLoading ? (
          <Center style={{ height: "100vh" }}>
            <Loader />
          </Center>
        ) : (
          <Table
            verticalSpacing="sm"
            highlightOnHover
            className="border-separate w-full"
            style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
          >
            <Table.Thead className="bg-white bg-opacity-70 rounded-2xl">
              <Table.Tr>
                {columns.includes("name") && (
                  <Table.Th className="px-6 py-3 text-left text-[#747474] font-medium text-sm rounded-l-2xl">
                    Name
                  </Table.Th>
                )}
                {columns.includes("invoiceDate") && (
                  <Table.Th className="px-6 py-3 text-center text-[#747474] font-medium text-sm">
                    Invoice Date
                  </Table.Th>
                )}
                {columns.includes("amount") && (
                  <Table.Th className="px-6 py-3 text-center text-[#747474] font-medium text-sm">
                    Amount
                  </Table.Th>
                )}
                {columns.includes("platformFee") && (
                  <Table.Th className="px-6 py-3 text-center text-[#747474] font-medium text-sm">
                    Platform Fee
                  </Table.Th>
                )}
                {columns.includes("actions") && (
                  <Table.Th className="px-6 py-3 text-left text-[#747474] font-medium text-sm rounded-r-2xl">
                    Action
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
            nextIcon={IconChevronRight}
            previousIcon={IconChevronLeft}
            firstIcon={IconChevronsLeft}
            lastIcon={IconChevronsRight}
          />
        </Group>
      )}
    </div>
  );
}
