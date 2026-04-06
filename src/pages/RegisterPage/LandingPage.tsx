import { Box, Flex, Image } from "@chakra-ui/react";
import { SbfButton } from "../../components/SbfButton";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";
import { useState } from "react";

const LandingPage = () => {
  const nav = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];

  const [lang, setLang] = useState<"ar" | "en">();

  return (
    <Flex
      direction="column"
      minH="100dvh"
      padding="32px"
      dir={isRTL ? "rtl" : "ltr"}
      pb="calc(env(safe-area-inset-bottom,0px) + 20px)"
    >
      <Flex justify="flex-end" mb="8px">
        <SbfButton
          size="sm"
          variant="secondary"
          onClick={() => setLang(language === "en" ? "ar" : "en")}
        >
          {lang === "en" ? "ع" : "E"}
        </SbfButton>
      </Flex>

      <Flex flex="1" align="center" justify="center">
        <Image
          src="splash.png"
          alt="Splash"
          maxW="320px"
          w="60%"
          objectFit="contain"
        />
      </Flex>

      <Box pb={12} w="100%">
        <Flex direction="column" gap={3}>
          <SbfButton
            variant="primary"
            size="lg"
            borderRadius="lg"
            shadow="on"
            onClick={() => nav("/lets-get-started")}
          >
            {t.landingPage.getStarted}
          </SbfButton>

          <SbfButton variant="text" size="lg" onClick={() => nav("/home")}>
            {t.landingPage.alreadyHaveAccount}
          </SbfButton>
        </Flex>
      </Box>
    </Flex>
  );
};

export default LandingPage;
