import { Box, Image, Stack, Text } from "@chakra-ui/react";
import complain from "../../../assets/images/complain.svg";
import { LuClock3 } from "react-icons/lu";
import { useUser } from "../../../context/UserContext";
import { translations } from "../../../locales";

const ServiceDetails = () => {
  const { language, isRTL } = useUser();
  const t = translations[language];

  return (
    <Box
      backgroundColor={"#E8E8E8"}
      borderRadius={"20px"}
      p={"16px"}
      mb={"23px"}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Stack direction={"row"}>
        <Image src={complain} alt="Service Image" boxSize={"71px"} />
        <Stack ps={"20px"}>
          <Text fontSize={"18px"} fontWeight={"590"}>
            {t.serviceDetails.title}
          </Text>
          <Text fontSize={"12px"} fontWeight={"400"}>
            {t.serviceDetails.description}
          </Text>
          <Stack direction={"row"} justifyItems={"center"} mt={"10px"}>
            <LuClock3 color={"#717171"} />
            <Text fontSize={"12px"} color={"#717171"}>
              {t.serviceDetails.responseTime}
            </Text>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ServiceDetails;
