import React, { useState } from "react";
import { pricingOptions } from "../../../../constants";
import { CheckCircle2 } from "lucide-react";
import { Modal } from "antd";
import SubscribeUserModal from "./SubscribeUserModal";

const PaymentModal = ({ setOpenModal, organizationId }) => {
  const [userModal, setUserModal] = useState(false);
  const handleSubscription = () => {
    console.log(organizationId);
    setUserModal(true);
  };
  return (
    <div className="flex flex-col items-center py-[5%] w-[100%]">
      <h2 className="text-3xl text-center my-8 tracking-wide">
        No Extra Charge
      </h2>
      <div className="flex flex-col md:flex-row md:my-4">
        <div className="py-3 md:py-0">
          <h1 className="text-3xl l tracking-wide text-left ">
            Choose Your Desire Plan
          </h1>
        </div>
      </div>
      <div className="flex flex-wrap  py-4">
        {pricingOptions.map((option, index) => (
          <div key={index} className="w-full  py-2 ">
            <div className="h-full flex flex-col justify-between  border-[2px] border-[#00000030] border-opacity-[19%] rounded-xl overflow-hidden pb-[3%] px-4">
              <div className="p-6">
                <p className="text-[18px]  mb-4">{option.title}</p>
                <p className="mb-4">
                  <span className="text-[24px] font-bold mr-2">
                    {option.price}
                  </span>
                  <span className="text-neutral-400 text-[14px] tracking-tight">
                    / {option.duration}
                  </span>
                </p>
                <ul>
                  {option.features.map((feature, index) => (
                    <li key={index} className="my-[5%] flex items-center">
                      <CheckCircle2 className="text-green-500" />
                      <span className="ml-2">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={handleSubscription}
                className="inline-flex justify-center items-center w-full h-12 p-4 bg-[#206EF5] text-white text-xl hover:bg-blue-700 transition duration-200"
              >
                Select Plan
              </button>
            </div>
          </div>
        ))}
      </div>
      <Modal
        title=""
        open={userModal}
        destroyOnClose={true}
        closable={false}
        footer={null}
        className="bg-input"
      >
        <SubscribeUserModal
          setUserModal={setUserModal}
          organizationId={organizationId}
          setOpenModal={setOpenModal}
        />
      </Modal>
    </div>
  );
};

export default PaymentModal;
