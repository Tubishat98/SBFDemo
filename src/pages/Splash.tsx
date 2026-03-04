import { Box, Flex, Image } from "@chakra-ui/react";
import { SbfButton } from "../components/button/SbfButton";

const Splash = () => {
  return (
    <Flex direction="column" minH="100vh">
      {/* middle */}
      <Flex flex="1" align="center" justify="center" px={6}>
        <Image
          src="splash.png"
          alt="Splash"
          maxW="320px"
          w="100%"
          objectFit="contain"
        />
      </Flex>

      {/* bottom buttons */}
      <Box px={6} pb={6} w="100%">
        <Flex direction="column" gap={3}>
          <SbfButton variant="primary">Get Started</SbfButton>
          <SbfButton variant="text">I already have an account</SbfButton>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Splash;
