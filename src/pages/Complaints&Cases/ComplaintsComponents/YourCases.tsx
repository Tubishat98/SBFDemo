import { Box, Text } from "@chakra-ui/react";
import { useUser } from "../../../context/UserContext";
import { translations } from "../../../locales";

const YourCases = (props: any) => {
  const { cases } = props;
  const { language, isRTL } = useUser();
  const t = translations[language];

  console.log("cases", cases);

  return (
    <Box my={"32px"} dir={isRTL ? "rtl" : "ltr"}>
      <Text fontSize={"17px"} fontWeight={"590"}>
        {t.yourCases.title}
      </Text>
    </Box>
  );
};

export default YourCases;
