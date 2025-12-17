import { Button, Text } from "@mantine/core";
import { IconCircleCheck } from "@tabler/icons-react";
import React, { useState } from "react";

const PricingModal = ({ user, onClose, handlePlanSelect }) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  const personalFeatures = [
    "Access to all free course",
    "View real-time course progress",
    "View real-time quiz progress",
    "Buy paid courses and upon completion a certificate is issued",
    "Get three users for free up to a month (After a month the subscription need to be upgraded to Business Premium)",
  ];

  const businessFeatures = [
    "Access to all free course",
    "View real-time course progress",
    "View real-time quiz progress",
    "Create and publish organization specific courses",
    "Create and publish courses on wAI Marketplace",
    "Earning Dashboard",
    "Buy paid courses and upon completion a certificate is issued",
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/20">
      <div className="relative w-full max-w-4xl mx-4">
        <div className="rounded-[29px] bg-[#e0e6e3] backdrop-blur-xl p-8 relative">
          <h2 className="text-center text-xl font-semibold mb-8">
            Choose Your Desire Plan
          </h2>
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-500 hover:bg-black/10 rounded-full p-2"
          >
            ✕
          </button>

          <div className="flex relative">
            {/* Dotted line separator */}
            <div className="absolute top-0 bottom-0 left-1/2 border-r border-blue-400 border-dashed"></div>

            {/* Personal Plan */}
            <div className="w-1/2 pr-8">
              <div className="flex flex-col items-start gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="58"
                  height="66"
                  viewBox="0 0 58 66"
                  fill="none"
                >
                  <path
                    d="M2.91641 15.2192L26.4857 1.69586C28.3099 0.64919 30.5582 0.673969 32.3589 1.76059L54.6287 15.1993C56.3656 16.2474 57.4273 18.1281 57.4273 20.1568V44.5949C57.4273 46.5722 56.4182 48.4129 54.7512 49.4764L32.4783 63.6849C30.6189 64.8711 28.2471 64.8979 26.3614 63.7541L2.79514 49.4598C1.06464 48.4102 0.0078125 46.5331 0.0078125 44.5092V20.2415C0.0078125 18.1672 1.11731 16.2515 2.91641 15.2192Z"
                    fill="#FC9F2D"
                  />
                  <path
                    d="M31.3727 33.6871L51.1365 21.9902C52.4231 21.2287 54.0496 22.1561 54.0496 23.6512V46.6807C54.0496 47.3565 53.6961 47.9832 53.1176 48.3327L33.7578 60.0292C32.4844 60.7985 30.8561 59.8986 30.83 58.4111L30.4259 35.382C30.4138 34.6879 30.7753 34.0407 31.3727 33.6871Z"
                    fill="white"
                  />
                </svg>
                <Text className="text-[23px] font-bold my-2 text-[#FC9F2D]">
                  Business Freemium Account
                </Text>
              </div>
              <div className="mb-6">
                <div className="text-3xl font-bold">$99 to $999</div>
                <div className="text-textColor">per course</div>
              </div>

              <Button
                className="w-full py-2 mb-6 !bg-[var(--primaryBlue)] hover:bg-purple-800 text-white rounded-lg"
                disabled
              >
                Your Current Plan
              </Button>

              <div className="text-sm text-textColor mb-4">
                For Growing teams
              </div>

              <ul className="space-y-4">
                {personalFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <IconCircleCheck
                      className="text-primary mt-1 flex-shrink-0"
                      size={18}
                    />
                    <span className="ml-2 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Plan */}
            <div className="w-1/2 pl-8">
              <div className="flex flex-col items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="58"
                  height="67"
                  viewBox="0 0 58 67"
                  fill="none"
                  className="mb-1"
                >
                  <path
                    d="M0.0078125 45.6829V20.9044C0.0078125 18.124 1.50288 15.5584 3.92189 14.1876L25.1526 2.15684C27.5137 0.81889 30.4039 0.818891 32.765 2.15684L53.9958 14.1876C56.4148 15.5584 57.9098 18.124 57.9098 20.9044V45.6829C57.9098 48.4633 56.4148 51.029 53.9958 52.3997L32.765 64.4305C30.4039 65.7684 27.5137 65.7684 25.1526 64.4305L3.92189 52.3997C1.50288 51.029 0.0078125 48.4633 0.0078125 45.6829Z"
                    fill="#106BEA"
                  />
                  <path
                    d="M7.74025 15.7444L28.0091 4.39383C28.6002 4.06282 29.3216 4.06595 29.9098 4.40206L49.7728 15.7523C51.0469 16.4804 51.0746 18.3079 49.823 19.0742L29.9595 31.2355C29.3463 31.6109 28.5752 31.6144 27.9587 31.2445L7.69027 19.0834C6.41897 18.3206 6.44668 16.4688 7.74025 15.7444Z"
                    fill="#FDFFFF"
                  />
                </svg>
                <Text className="text-[23px] font-bold my-2 text-blue-500">
                  Business Premium Account
                </Text>
              </div>
              <div className="mb-6">
                <div className="text-3xl font-bold">$5</div>
                <div className="text-gray-500">per user/per month</div>
              </div>
              {user?.organization?.subscriptionStatus !== "active" ? (
                <Button
                  className="w-full py-1 mb-6 !bg-[var(--primaryBlue)] hover:bg-purple-800 text-white rounded-lg"
                  onClick={handlePlanSelect}
                >
                  Upgrade Plan
                </Button>
              ) : (
                <Button
                  className="w-full py-1 mb-6 bg-transparent border-2 border-green-600 text-green-600 hover:bg-transparent hover:text-green-600 rounded-lg"
                  // onClick={handlePlanSelect}
                  // disabled
                >
                  Active
                </Button>
              )}

              <div className="text-sm text-gray-600 mb-4">
                For scaling business
              </div>
              <ul className="space-y-4">
                {businessFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <IconCircleCheck
                      className="text-primary mt-1 flex-shrink-0"
                      size={18}
                    />
                    <span className="ml-2 text-sm flex items-center">
                      {typeof feature === "string" ? (
                        feature
                      ) : (
                        <>
                          {feature.text}
                          {feature.comingSoon && (
                            <span className="ml-2 px-2 py-1 text-xs text-white rounded-[11px] bg-gradient-to-r from-[#8057C6] to-[#F56266]">
                              Coming Soon
                            </span>
                          )}
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;
