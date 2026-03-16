import { SbfButton } from "../../../components/SbfButton";
import { Box, Image, Stack, Text } from "@chakra-ui/react";
import MapImg from "../../../assets/images/Map_En1.svg";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../context/UserContext";
import { translations } from "../../../locales";

const ExploreRoutes = () => {
  const navigate = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];

  return (
    <Box dir={isRTL ? "rtl" : "ltr"}>
      <Stack mb={"26px"}>
        <Text fontSize={"17px"} fontWeight={"590"}>
          {t.exploreRoutes.title}
        </Text>
      </Stack>

      <Box px={"48px"}>
        <Image
          src={MapImg}
          alt="Product image"
          objectFit="cover"
          height="100%"
          width="100%"
          borderRadius="16px 16px 0px 0px"
          loading="lazy"
          fetchPriority="high"
        />
      </Box>

      <SbfButton
        size="md"
        width={"100%"}
        my={"24px"}
        variant={"secondary"}
        borderColor={"#161616"}
        onClick={() => navigate("/map")}
      >
        {t.exploreRoutes.useInteractiveMap}
      </SbfButton>
    </Box>
  );
};

export default ExploreRoutes;
