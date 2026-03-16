import { Box, Stack } from "@chakra-ui/react";
import { SbfButton } from "../../../components/SbfButton";
import rightImg from "../../../assets/images/rightArt.svg";
import { useUser } from "../../../context/UserContext";
import { translations } from "../../../locales";

const EnableActivityTracking = () => {
  const { language, isRTL } = useUser();
  const t = translations[language];

  return (
    <Box
      w={"100%"}
      backgroundColor={"white"}
      border={"1px solid #E0E0E0"}
      borderRadius={"20px"}
      p={"15px 0 15px 16px"}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Stack
        direction={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Box>
          <Box fontSize={"20px"} fontWeight={"590"}>
            {t.enableActivityTracking.title}
          </Box>
          <Box fontSize={"14px"} fontWeight={"400"} my={"16px"}>
            {t.enableActivityTracking.description}
          </Box>
          <SbfButton p={"2px 13px"} borderRadius={"12px"} boxShadow={"none"}>
            {t.enableActivityTracking.learnMore}
          </SbfButton>
        </Box>
        <img src={rightImg} alt="Activity Tracking" />
      </Stack>
    </Box>
  );
};

export default EnableActivityTracking;
