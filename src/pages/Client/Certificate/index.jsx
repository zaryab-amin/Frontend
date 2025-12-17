import { Card } from "@mantine/core";
import CertificateTable from "../Home/Certification/components/certificateTable";
import { useQuery } from "@tanstack/react-query";
import { API_URL } from "../../../config";
import { api } from "../../../config/api";

const CertificateDashboard = () => {

  const { data: certificates } = useQuery({
    queryKey: ["userCertificates"], // Changed this to be unique
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/certificate/`); // Make sure the URL is correct
        console.log("reports--------->", res?.data?.data);
        return res?.data?.data;
      } catch (error) {
        console.error("Error fetching reports:", error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  return (
    <div className="">
      <Card className="mt-3 bg-transparent">
        <CertificateTable data={certificates} />
      </Card>
    </div>
  );
};

export default CertificateDashboard;
