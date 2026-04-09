import { Text, VStack } from "@chakra-ui/react";
import { useUser } from "../context/UserContext";
import { translations } from "../locales";
import ConstructionCrane from "../assets/images/under-construction.png";
import { SbfButton } from "../components/SbfButton";
import { useNavigate } from "react-router-dom";

export default function ConstructionPage() {
  document.body.style.background = "#F5F5F5";
  
  const navigate = useNavigate();
  const { language } = useUser();
  const t = translations[language];

  return (
    <VStack colorPalette="teal" height="100%" justify="center">
      <img src={ConstructionCrane} alt="" width="40%" />
      <Text>{t.underConstruction}</Text>
      
      <SbfButton p="2px 13px" borderRadius="12px" boxShadow="none" onClick={() => navigate(-1)}>
        {t.otpPage.goBack}
      </SbfButton>
    </VStack>
  );
}
