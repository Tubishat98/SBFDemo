import { Box, Stack } from "@chakra-ui/react";
import { SbfButton } from "../../../components/SbfButton";
import rightImg from "../../../assets/images/rightArt.svg";
import { useUser } from "../../../context/UserContext";
import { translations } from "../../../locales";
import { useNavigate } from "react-router-dom";

const EnableActivityTracking = () => {
  const navigate = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];

  return (
    <Box
      w="100%"
      bg="white"
      border="1px solid #E0E0E0"
      borderRadius="20px"
      pt="15px"
      pb="15px"
      ps="16px"
      pe="16px"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Box>
          <Box fontSize="20px" fontWeight="590">
            {t.enableActivityTracking.title}
          </Box>

          <Box fontSize="14px" fontWeight="400" my="16px">
            {t.enableActivityTracking.description}
          </Box>

          <SbfButton p="2px 13px" borderRadius="12px" boxShadow="none" onClick={() => navigate("/activity-tracking")}>
            {t.enableActivityTracking.learnMore}
          </SbfButton>
        </Box>

        <img src={rightImg} alt="Activity Tracking" />
      </Stack>
    </Box>
  );
};

export default EnableActivityTracking;
