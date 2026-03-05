import { Stack } from "@chakra-ui/react";

import complain from "../../../assets/images/complain.svg";
import lost from "../../../assets/images/lostAndFound.svg";
import guide from "../../../assets/images/mapGuid.svg";
import { Box, Text } from "@chakra-ui/react";

const ServicesQuickAccess = () => {
  const services = [
    {
      id: 1,
      name: "Lost & Found",
      link: "Description for Service 1",
      image: lost,
    },
    {
      id: 2,
      name: "Complaints & Cases",
      link: "Description for Service 2",
      image: complain,
    },
    {
      id: 3,
      name: "Boulevard Guide",
      link: "Description for Service 3",
      image: guide,
    },
  ];
  return (
    <>
      <Text fontSize={"17px"} fontWeight={"590"}>
        Services Quick Access
      </Text>

      <Stack direction={"row"} mt={"16px"}>
        {services.map((service) => (
          <Box key={service.id} overflow="hidden" flex="1">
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
    </>
  );
};

export default ServicesQuickAccess;
