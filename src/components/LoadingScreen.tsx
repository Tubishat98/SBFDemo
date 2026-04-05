


import { Spinner, Text, VStack } from "@chakra-ui/react";
import { useUser } from "../context/UserContext";
import translations from "../locales";

const LoadingScreen = () => {
  const { language } = useUser();
  const t = translations[language];

  return (
    <VStack colorPalette="teal" height="100%" justify="center">
      <Spinner color="colorPalette.600" />
      <Text color="colorPalette.600">{t.loading}</Text>
    </VStack>
  );
};

export default LoadingScreen;
