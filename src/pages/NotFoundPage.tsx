import { Flex, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../components/SbfButton";
import { useUser } from "../context/UserContext";
import { translations } from "../locales";

export default function NotFoundPage() {
  document.body.style.background = "#F5F5F5";
  
  const nav = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];

  return (
    <Flex
      minH="100%"
      direction="column"
      align="center"
      justify="center"
      gap={4}
      p={6}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Text fontSize="48px" fontWeight="700">
        404
      </Text>

      <Text fontSize="18px" color="gray.600" textAlign="center">
        {t.notFound.message}
      </Text>

      <SbfButton variant={"primary"} onClick={() => nav("/home")}>
        {t.notFound.goHome}
      </SbfButton>
    </Flex>
  );
}
