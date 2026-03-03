import { Box, Flex } from "@chakra-ui/react";
import { SbfButton } from "../components/SbfButton";
const Demo = () => {
  return (
    <Box w="full" h="full">
      <Flex w="full" gap={5} flexDir="column">
        <SbfButton
          variant="primary"
          size="md"
          leftIcon={<img src="/vite.svg" alt="" width={20} height={20} />}
          justify={"center"}
        >
          Start
        </SbfButton>

        <SbfButton
          variant="secondary"
          size="md"
          justify={"start"}
          //   leftIcon={<img src="/vite.svg" alt="" width={20} height={20} />}
          //   isDisabled={false}
          //   isLoading={false}
          //   loadingText="starting"
        >
          Start
        </SbfButton>
        <SbfButton
          variant="text"
          size="sm"
          leftIcon={<img src="/vite.svg" alt="" width={20} height={20} />}
        />
      </Flex>
    </Box>
  );
};
export default Demo;
