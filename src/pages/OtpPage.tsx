import { Box, Flex, Image, Input, Span } from "@chakra-ui/react";
import { SbfButton } from "../components/SbfButton";
import { useNavigate } from "react-router-dom";

const LetsGetStarted = () => {
  const nav = useNavigate();
  return (
    <Flex direction="column" minH="100vh">
      <Span>Hello!</Span>
      <Span>What Should We Call you?</Span>
      <Input border={"none"} h={"100px"} w={"100px"} />
    </Flex>
  );
};

export default LetsGetStarted;
