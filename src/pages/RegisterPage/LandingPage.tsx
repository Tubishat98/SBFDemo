import { Box, Flex, Image } from "@chakra-ui/react";
import { SbfButton } from "../../components/SbfButton";
import { useNavigate } from "react-router-dom";

const LetsGetStarted = () => {
  const nav = useNavigate();
  return (
    <Flex direction="column" minH="100vh" padding={"32px"}>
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
            size={"lg"}
            borderRadius={"lg"}
            shadow={"on"}
            onClick={() => nav("lets-get-started")}
          >
            Get Started
          </SbfButton>
          <SbfButton variant="text" size={"lg"}>
            I already have an account
          </SbfButton>
        </Flex>
      </Box>
    </Flex>
  );
};

export default LetsGetStarted;
