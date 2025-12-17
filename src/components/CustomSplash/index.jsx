import { Center, Text } from "@mantine/core";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();

  // setTimeout(() => {
  //   navigate("/home");
  // }, 3000);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
      className="w-full h-screen justify-center items-center flex flex-col fixed z-[99999]"
    >
      <div className="h-screen w-full bg-cover bg-center bg-app-background">
        <Center className="h-screen">
          <Text
            className="font-extrabold text-[100px] font-sans"
            variant="gradient"
            gradient={{ from: "blue", to: "cyan", deg: 90 }}
          >
            wAI
          </Text>
        </Center>
      </div>
    </motion.div>
  );
};

export default SplashScreen;
