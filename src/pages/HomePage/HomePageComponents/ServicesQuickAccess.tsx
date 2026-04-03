import { Stack, Box, Text } from "@chakra-ui/react";
import complain from "../../../assets/images/complain.svg";
import lost from "../../../assets/images/lostAndFound.svg";
import guide from "../../../assets/images/mapGuid.svg";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../context/UserContext";
import { translations } from "../../../locales";

const ServicesQuickAccess = () => {
  const navigate = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];

  const services = [
    {
      id: 1,
      name: t.servicesQuickAccess.lostAndFound,
      link: "/new-case-request?caseType=4e8aa3a4-ea1f-f111-88b1-6045bd07e2cb",
      image: lost,
    },
    {
      id: 2,
      name: t.servicesQuickAccess.complaintsAndCases,
      link: "/complaints-and-cases",
      image: complain,
    },
    {
      id: 3,
      name: t.servicesQuickAccess.boulevardGuide,
      link: "Description for Service 3",
      image: guide,
    },
  ];

  const onServiceClick = (link: string) => {
    navigate(link);
  };

  return (
    <Box dir={isRTL ? "rtl" : "ltr"}>
      <Text fontSize={"17px"} fontWeight={"590"}>
        {t.servicesQuickAccess.title}
      </Text>

      <Stack direction={"row"} mt={"16px"}>
        {services.map((service) => (
          <Box
            key={service.id}
            overflow="hidden"
            flex="1"
            cursor="pointer"
            onClick={() => onServiceClick(service.link)}
          >
            <Box
              p={4}
              background={"white"}
              borderWidth="1px"
              borderRadius="20px"
              display={"flex"}
              justifyContent={"center"}
            >
              <img
                src={service.image}
                alt={service.name}
                style={{ width: "61px", height: "auto" }}
              />
            </Box>

            <Text
              mt={2}
              fontSize={"14px"}
              fontWeight={"510"}
              textAlign={"center"}
            >
              {service.name}
            </Text>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default ServicesQuickAccess;
