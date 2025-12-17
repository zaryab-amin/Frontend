import React, { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import BackgroundCertificate from "../../../../assets/assets/Certificate-Background.png";
import { useParams } from "react-router-dom";
import { useGetCertificateQuery } from "../../../../features/certificate/getCertificate";

const Certificate = () => {
  const certificateRef = useRef();

  const [certifcate, setcertificate] = useState(null);

  const { id } = useParams();

  const { data } = useGetCertificateQuery(id);

  useEffect(() => {
    if (data) {
      setcertificate(data.data);
    }
  }, [data]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };

    const formattedDate = date.toLocaleDateString("en-US", options);
    return formattedDate;
  };

  function addYearToDate(dateString) {
    const date = new Date(dateString);
    date.setFullYear(date.getFullYear() + 1);
    const newDate = new Date(date.toISOString());
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };

    const formattedDate = newDate.toLocaleDateString("en-US", options);
    return formattedDate;
  }

  const handleDownload = () => {
    html2canvas(certificateRef.current, {
      scale: 2,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      const pdf = new jsPDF("landscape", "mm", "a4");
      pdf.addImage(imgData, "PNG", 0, 0, 298, 210);
      pdf.save("certificate.pdf");
    });
  };

  return (
    <div className="py-[1%] pl-[1%] w-full">
      {certifcate !== null ? (
        <>
          <div
            className="h-[93vh] w-[120vh] bg-cover bg-center"
            style={{ backgroundImage: `url(${BackgroundCertificate})` }}
            ref={certificateRef}
          >
            <div className="flex flex-row justify-between">
              <div className="w-[36.5%] pl-[5%] pt-[28%] ">
                <div className="border-[1px] border-white w-[85%] mb-[5%] mt-[10%]" />
                <div className="w-[85%]">
                  <p className="text-center font-bold text-[30px] font-poppins text-white">
                    {certifcate.courseId?.courseName}
                  </p>
                </div>
                <div className="border-[1px] border-white w-[85%] mt-[10%]" />
              </div>
              <div className="w-[65%]  pt-[13%]">
                <h1 className="font-poppins  font-bold text-yellow-600 text-center text-[40px] tracking-wider">
                  {certifcate.user.name}
                </h1>
                <div className="mb-[5%] mt-[7%] px-[4%]  h-[35vh]">
                  <p className=" text-center font-poppins ">
                    {certifcate.certificateDescription}
                  </p>
                </div>
                <div className=" w-[30%] ml-[3%] text-center mt-[5%]">
                  <p className="font-bold text-[18px] font-poppins ">
                    {certifcate.certificateId}
                  </p>
                </div>
                <div className="flex flex-row justify-between mt-[12%] pl-[7%] pr-[4%]">
                  <div className="w-[30%] ">
                    <p className="font-bold font-poppins text-[14px] ml-[10%]">
                      {formatDate(certifcate.createdAt)}
                    </p>
                  </div>
                  <div className="w-[30%]  ">
                    <p className="font-bold font-poppins text-[14px] ml-[10%]">
                      {addYearToDate(certifcate.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button
            className="my-[2%] bg-violet text-white w-[10%] py-2 rounded-lg"
            onClick={handleDownload}
          >
            download
          </button>
        </>
      ) : null}
    </div>
  );
};

export default Certificate;
