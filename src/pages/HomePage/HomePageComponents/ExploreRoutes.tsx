import { SbfButton } from "../../../components/SbfButton";
import { Box, Image, Stack, Text } from "@chakra-ui/react";
import MapImg from "../../../assets/images/Map_En1.svg";
import { useNavigate } from "react-router-dom";

const ExploreRoutes = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Stack mb={"26px"}>
        <Text fontSize={"17px"} fontWeight={"590"}>
          Explore Routes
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
        Use Interactive Map
      </SbfButton>
    </Box>
  );
};

export default ExploreRoutes;
