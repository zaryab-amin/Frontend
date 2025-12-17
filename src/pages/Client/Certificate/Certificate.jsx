import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import Badge from "../../../assets/badge.png";
import RTPCertifiedlogo from "../../../assets/RTPCertifiedlogo.png";
import PSLogo from "../../../assets/WhitePSLogo.png";
import Globallogo from "../../../assets/Globallogo.png";
import { useQuery } from "@tanstack/react-query";
import { API_URL } from "../../../config";
import { api } from "../../../config/api";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import { Text } from "@mantine/core";
import DOMPurify from "dompurify";
import { useAcademyStore } from "../../../store/useStore";
import { isPrescientOrganization } from "../../../utils";

const Certificate = ({ certificateInfo }) => {
  const certificateRef = useRef(null);
  const { certificateId } = useParams();
  const { user } = useAcademyStore();

  const { data: certificateData } = useQuery({
    queryKey: ["userReportStats"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/certificate/${certificateId}`);
        return res?.data?.data;
      } catch (error) {
        console.error("Error fetching report stats:", error);
        return {};
      }
    },
    enabled: !certificateInfo,
    refetchOnWindowFocus: false,
  });

  const downloadPDF = () => {
    const input = certificateRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: [input?.clientWidth, input?.clientHeight],
      });
      pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        input?.clientWidth,
        input?.clientHeight
      );
      pdf.save("certificate.pdf");
    });
  };

  const certificate = certificateInfo || certificateData;

  return (
    <div>
      <div id="certificatePrintArea" className="certificate-container">
        <div ref={certificateRef} className="certificate bg-certificate">
          <div className="header">
            <img src={Badge} alt="President Certified Seal" className="seal" />
            <div className="header-content">
              <div className="header-flex">
                <div className="title">
                  <h1>CERTIFICATE</h1>
                  <h2>OF APPRECIATION</h2>
                </div>
                <div className="logo-flex">
                  {isPrescientOrganization(user) && (
                    <>
                      <img
                        src={RTPCertifiedlogo}
                        alt="Logo 1"
                        className="logo-img"
                      />
                    </>
                  )}

                  <img src={Globallogo} alt="Logo 2" className="logo-img" />
                  {isPrescientOrganization(user) ? (
                    <>
                      <img src={PSLogo} alt="Logo 3" className="logo-img" />
                    </>
                  ) : (
                    <>
                      <img
                        src={user?.organization?.organizationLogo}
                        alt="Logo 3"
                        className="logo-img"
                      />
                    </>
                  )}
                </div>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="382"
                height="2"
                viewBox="0 0 582 2"
                fill="none"
              >
                <path
                  d="M581.993 0.509766H-0.00585938V1.67844H581.993V0.509766Z"
                  fill="#555454"
                />
              </svg>
              <div className="mt-content">
                <div className="content">
                  <p className="intro">
                    THIS CERTIFICATE IS PROUDLY PRESENTED TO
                  </p>
                  <h2 className="name">{certificate?.user?.name}</h2>
                  <p className="course">{certificate?.certificateTitle}</p>
                  <Text
                    lh={"22px"}
                    size="14px"
                    mt={10}
                    lineClamp={2}
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        certificate?.certificateDescription
                      ),
                    }}
                  />
                </div>
              </div>
              <div className="footer">
                <div className="footer-item space-y-3">
                  <p className="footer-text">{certificate?.certificateId}</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="207"
                    height="2"
                    viewBox="0 0 207 2"
                    fill="none"
                  >
                    <path
                      d="M0 1.19678H206.537"
                      stroke="#555454"
                      strokeWidth="1.34115"
                    />
                  </svg>
                  <p className="footer-label">CERTIFICATION ID</p>
                </div>
                <div className="footer-item space-y-3">
                  <p className="footer-text signature">Fabrice Mouret</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="207"
                    height="2"
                    viewBox="0 0 207 2"
                    fill="none"
                  >
                    <path
                      d="M0 1.19678H206.537"
                      stroke="#555454"
                      strokeWidth="1.34115"
                    />
                  </svg>
                  <p className="footer-label">CHAIRMAN, wAI</p>
                </div>
                <div className="footer-item space-y-3">
                  <p className="footer-text">
                    {dayjs(certificate?.createdAt)?.format("MMM DD YYYY")}
                  </p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="167"
                    height="2"
                    viewBox="0 0 207 2"
                    fill="none"
                  >
                    <path
                      d="M0 1.19678H206.537"
                      stroke="#555454"
                      strokeWidth="1.34115"
                    />
                  </svg>
                  <p className="footer-label">DATE OF ISSUE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="actions">
        <button className="styled-button" onClick={downloadPDF}>
          Download PDF
        </button>
      </div>

      <style jsx>{`
        .certificate-container {
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          min-height: 50vh;
        }

        .certificate {
          min-width: 400mm;
          height: 210mm;
          color: #ffd700;
          font-family: Arial, sans-serif;
          display: flex;
          flex-direction: column;
          padding-left: 20px;
          padding-right: 20px;
          box-sizing: border-box;
          background-size: cover;
          background-position: center;
          border-radius: 16px;
          position: relative;
          flex: 1;
        }

        .header {
          display: flex;
          align-items: flex-start;
        }

        .seal {
          width: 200px;
          height: auto;
        }

        .header-content {
          width: 100%;
          padding-left: 1%;
        }

        .header-flex {
          display: flex;
          justify-content: space-between;
          padding-top: 10%;
          width: 100%;
          padding-right: 5%;
        }

        .title {
          text-align: left;
        }

        .title h1 {
          color: #dfb850;
          font-size: 50.286px;
          font-style: normal;
          font-weight: 600;
        }

        .title h2 {
          color: #dfb850;
          font-size: 26.738px;
          font-style: normal;
          font-weight: 400;
          letter-spacing: 1.604px;
        }

        .logo-flex {
          display: flex;
          flex-direction: row;
          gap: 20px;
        }

        .logo-img {
          height: 70px;
        }

        .content {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .mt-content {
          margin-top: 3%;
        }

        .intro {
          color: #c1c0c0;
          font-size: 17.903px;
          font-style: normal;
          font-weight: 500;
          line-height: normal;
        }

        .name {
          color: #fff;
          font-family: "Great Vibes";
          font-size: 70.773px;
          font-style: normal;
          font-weight: 400;
          line-height: normal;
          margin-top: 30px;
        }

        .course {
          color: #dfb850;
          font-size: 24.93px;
          font-style: normal;
          font-weight: 500;
          line-height: normal;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0px;
          color: white;
          border-radius: 10px;
          gap: 40px;
          width: 80%;
          margin-bottom: 20px;
          margin-top: 40px;
        }

        .footer-item {
          text-align: center;
        }

        .footer-text {
          font-size: 18px;
          margin: 0;
        }

        .footer-label {
          font-size: 14px;
          color: #dfb850;
          margin-top: 5px;
        }

        .signature {
          font-family: "Cursive", cursive;
          font-size: 22px;
        }

        .footer p {
          margin: 0;
        }

        .styled-button {
          background: linear-gradient(
            90deg,
            #4caf50,
            #2e7d32
          ); /* Gradient background */
          color: white;
          font-size: 16px;
          padding: 12px 24px;
          border: none;
          border-radius: 8px; /* Rounded corners */
          cursor: pointer;
          box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow */
          transition: background 0.3s ease, transform 0.2s ease;
          font-family: "Arial", sans-serif; /* Font style */
        }

        .styled-button:hover {
          background: linear-gradient(
            90deg,
            #2e7d32,
            #1b5e20
          ); /* Darker gradient on hover */
          transform: translateY(-2px); /* Slight hover effect */
        }

        .styled-button:active {
          transform: translateY(0); /* Reset hover effect on click */
          background: linear-gradient(
            90deg,
            #388e3c,
            #2e7d32
          ); /* Clicked effect */
        }

        .actions {
          margin-top: 20px;
          display: flex;
          justify-content: center;
        }

        @media print {
          body * {
            visibility: hidden;
          }

          #certificatePrintArea,
          #certificatePrintArea * {
            visibility: visible;
          }

          #certificatePrintArea {
            position: absolute;
            left: 0;
            top: 0;
          }

          .certificate {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
};

export default Certificate;
