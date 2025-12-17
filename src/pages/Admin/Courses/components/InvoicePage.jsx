import { Box, Card, Group, Text } from "@mantine/core";
import React, { useEffect } from "react";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import InvoiceTable from "./InvoiceTable";

const InvoicePage = () => {
  const { courseId } = useParams();
  const { data: invoices, isLoading: invoiceLoading } = useQuery({
    queryKey: ["userInvoices"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/course-invoice/${courseId}`);

        console.log(res.data.data);
        return res?.data.data;
      } catch (error) {
        console.error("Error fetching report stats:", error);
        return {};
      }
    },
    refetchOnWindowFocus: false,
  });

  return (
    <div className="w-full">
      <Card
        className="mt-8 bg-[var(--bgGrey)] border border-[#4b4b4b] rounded-2xl p-3"
        style={{ height: "calc(100% - 175px)" }} // Inline style for height
      >
        <div className="rounded-2xl">
          <div className="flex flex-col lg:flex-row justify-between">
            <Group
              position="apart"
              mb="md"
              className="flex justify-start lg:space-x-6"
            >
              <Text className="font-bold text-lg text-white">
                Course Invoices
              </Text>
            </Group>
            {/* <Box
              position="apart"
              mb="md"
              className="flex flex-col lg:flex-row justify-start lg:space-x-1 space-y-3 lg:space-y-0"
            >
              <SearchInput
                placeholder="Search..."
                // value={search}
                // onChange={(e) => setSearch(e.currentTarget.value)}
              />
            </Box> */}
          </div>
        </div>
        <InvoiceTable
          data={invoices}
          showSearch={false}
          // activePage={activePage}
          // setActivePage={setActivePage}
          isLoading={invoiceLoading}
        />
      </Card>
    </div>
  );
};

export default InvoicePage;