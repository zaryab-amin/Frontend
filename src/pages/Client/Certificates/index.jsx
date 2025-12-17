import React, { useEffect, useState } from "react";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import { useSelector } from "react-redux";
import CertificateCard from "./components/Cards";
import { useGetCertificateByUserQuery } from "../../../features/certificate/getCertificate";
import Spinner from "../../../components/Others/Spinner";
import Empty from "../../../assets/assets/empty-box.png";

const Certificates = () => {
  const [certificateData, setCertificateData] = useState([]);
  const user = useSelector(selectCurrentUser);
  const { data, isLoading, refetch } = useGetCertificateByUserQuery();

  useEffect(() => {
    if (data) {
      console.log(data);
      setCertificateData(data.data);
    }
  }, [data]);
  return (
    <div className="w-full h-full  overflow-hidden md:pl-[3%] pl-[5%] pr-[10%] bg-inputBg">
      <div className="flex flex-col justify-between md:pt-[2%] pt-[10%] pb-[2%] w-full">
        <h2 className="text-heading md:text-[16px] text-[22px] font-medium leading-7 tracking-wider font-poppins">
          Hi {user.name},
        </h2>
        <p className="font-bold font-poppins md:text-[30px] text-[24px] md:my-[1%] my-[4%] text-heading">
          Welcome Back !
        </p>
      </div>
      <p className="font-bold font-poppins md:text-[30px] text-[24px] md:my-[1%] my-[4%] text-heading">
        Certificates
      </p>
      <div className="border-t-[1px] w-full md:my-[3%] my-[10%] border-lightGray" />

      <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center w-screen h-screen">
            <Spinner />
          </div>
        ) : (
          <>
            {certificateData.length > 0 ? (
              <>
                {certificateData.map((certificate) => (
                  <CertificateCard
                    key={certificate._id}
                    id={certificate.certificateId}
                    title={certificate.courseName}
                    image={certificate.courseImage}
                    date={certificate.createdAt}
                  />
                ))}
              </>
            ) : (
              <div className="flex justify-center">
                <img src={Empty} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Certificates;
