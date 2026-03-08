import { Flex, Span, Textarea } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useState } from "react";

const RegisterNamePage = () => {
  const nav = useNavigate();
  const [input, setInput] = useState("");

  return (
    <Flex
      direction="column"
      minH="100vh"
      pt="calc(env(safe-area-inset-top) + 50px)"
      pb="calc(env(safe-area-inset-bottom))"
      pl={"32px"}
      pr={"32px"}
    >
      <Span fontSize="32px" lineHeight="40px" color="black">
        Hello!
      </Span>
      <Span fontSize="18px" lineHeight="24px" color="#525866" pt={2}>
        What Should We call you?
      </Span>

      <Textarea
        value={input}
        mt={10}
        w="full"
        placeholder="USERNAME"
        fontSize="5xl"
        lineHeight="1.1"
        resize="none"
        autoresize
        maxH="5lh"
        bg="transparent"
        _placeholder={{ color: "gray.500" }}
        focusRingColor="transparent"
        border={"none"}
        onChange={(e) => setInput(e.target.value)}
      />

      <SbfButton
        variant="primary"
        mt="auto"
        onClick={() => nav("/personal-info")}
        isDisabled={input === ""}
      >
        Next
      </SbfButton>
    </Flex>
  );
};

export default RegisterNamePage;
