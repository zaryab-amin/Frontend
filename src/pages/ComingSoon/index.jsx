import { useEffect, useState } from "react";
import { Title, Text, Group, Image } from "@mantine/core";
import {
  IconBrandFacebook,
  IconBrandTwitter,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconBrandInstagram,
} from "@tabler/icons-react";
import Logo from "../../assets/prescientSecurityLogo.png";
import BackgroundImage from "../../assets/DashboardBackground.png";
import planetImage from "../../assets/assets/Group 1707479411.svg";
import circleImage from "../../assets/assets/02.svg";
import BottomImage from "../../assets/assets/bottomImage.svg";
import FooterCircle from "../../assets/assets/03.svg";
import DottedElement from "../../assets/assets/dottedElement.svg";

const targetDate = new Date().getTime() + 7 * 24 * 60 * 60 * 1000; // 7 days from now

const calculateTimeLeft = (endDate) => {
  const now = new Date().getTime();
  const difference = endDate.getTime() - now;

  let timeLeft = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

export default function CountdownPage() {
  const endDate = new Date("2025-07-15T00:00:00Z"); // Adjust as needed
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(endDate));
  console.log(Logo, "<=== logo");
  console.log(BackgroundImage, "<=== backgroundImage");
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(endDate));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#427A8A] text-white px-4 sm:px-10 pb-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${BackgroundImage})`,
          opacity: 0.09,
          zIndex: 0,
        }}
      ></div>

      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 sm:top-10 sm:left-20 sm:transform-none">
        <Image
          src={Logo}
          alt="wAI"
          className="w-[180px] h-[50px] sm:w-[250px] sm:h-[70px]"
        />
      </div>
      <div className="absolute bottom-[40%] left-[2%] sm:left-[5%] w-[100px] h-[100px] sm:w-[150px] sm:h-[150px] animate-float">
        <img
          src={planetImage}
          alt="Planet"
          className="w-full h-full object-contain"
        />
      </div>

      <img
        src={DottedElement}
        alt=""
        className="absolute top-[20%] right-[5%] transform -translate-y-1/2 w-[40px] h-[40px] sm:w-[60px] sm:h-[60px] object-contain"
      />

      <div className="flex justify-center mt-20">
        <div className="w-full max-w-4xl rounded-3xl p-20 sm:p-10 text-center">
          <Title
            order={2}
            className="text-2xl sm:text-6xl w-full max-w-[885px] mx-auto font-bold mb-4"
          >
            Our Dashboard is Under Construction
          </Title>

          <Text className="text-gray-300 text-sm sm:text-lg my-6 sm:my-10 max-w-sm sm:max-w-lg mx-auto">
            Get ready to witness an all-new dashboard with better performance,
            amazing features & impactful security tools.
          </Text>

          <div className="flex items-center justify-center">
            <Group
              position="center"
              spacing="md sm:xl"
              className="text-white text-xl sm:text-3xl font-bold flex-wrap justify-center"
            >
              {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
                <div
                  key={label}
                  className="bg-[#2B2B2B38] rounded-lg w-20 h-24 sm:w-28 sm:h-32 flex flex-col items-center justify-center text-center m-2"
                >
                  <p className="text-3xl sm:text-4xl font-semibold leading-none mb-1">
                    {Object.values(timeLeft)[i]}
                  </p>
                  <p className="text-xs sm:text-sm font-medium mt-1 leading-none">
                    {label}
                  </p>
                </div>
              ))}
            </Group>
          </div>
        </div>
      </div>

      <img
        src={circleImage}
        alt=""
        className="absolute top-[60%] right-[20px] sm:right-[100px] transform -translate-y-1/2 w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] animate-float object-contain"
      />
      <footer className="absolute bottom-0 left-0 w-full h-[200px] sm:h-[220px] flex flex-col items-center justify-center space-y-4 bg-transparent overflow-hidden">
        <img
          src={FooterCircle}
          alt=""
          className="absolute top-[10%] left-[10%] sm:left-[25%] transform -translate-y-1/2 w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] animate-float object-contain"
        />

        <img
          src={BottomImage}
          alt="Footer Decoration"
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-[160px]  object-cover sm:object-contain opacity-70 pointer-events-none z-0"
        />

        <div className="flex space-x-6 z-10">
          <IconBrandYoutube size={20} className="text-[#FFFFFF66]" />
          <IconBrandLinkedin size={20} className="text-[#FFFFFF66]" />
          <IconBrandTwitter size={20} className="text-[#FFFFFF66]" />
          <IconBrandFacebook size={20} className="text-[#FFFFFF66]" />
          <IconBrandInstagram size={20} className="text-[#FFFFFF66]" />
        </div>
        <Text className="text-[#FFFFFF66] text-sm z-10">
          wAI - © 2024 All Rights Reserved.
        </Text>
      </footer>
    </div>
  );
}
