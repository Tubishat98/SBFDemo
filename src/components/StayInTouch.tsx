import { SbfButton } from "./SbfButton";
import { Box, Text, Card, Image } from "@chakra-ui/react";
import stripstop from "../assets/images/stripstop.png";
import { useUser } from "../context/UserContext";
import { translations } from "../locales";
import { useNavigate } from "react-router-dom";

const StayInTouch = () => {
  const navigate = useNavigate();
  const { language, isRTL, dir } = useUser();
  const t = translations[language];

  return (
    <Card.Root
      p={0}
      backgroundColor="white"
      borderRadius="24px"
      border="none"
      my="32px"
      dir={dir}
    >
      <Card.Header p={0}>
        <Image
          src={stripstop}
          alt={t.stayInTouch.imageAlt}
          maxW={{ base: "100%", md: "300px" }}
          borderRadius="24px 24px 0 0"
        />
      </Card.Header>

      <Card.Body px="30px">
        <Box w="100%" textAlign={isRTL ? "right" : "center"}>
          <Text fontSize="20px" fontWeight="590">
            {t.stayInTouch.title}
          </Text>

          <Text fontSize="16px" color="#161616" fontWeight="510" my="16px">
            {t.stayInTouch.description}
          </Text>

          <SbfButton w="100%" onClick={() => navigate("/stay-in-touch")}>{t.stayInTouch.button}</SbfButton>
        </Box>
      </Card.Body>
    </Card.Root>
  );
};

export default StayInTouch;
