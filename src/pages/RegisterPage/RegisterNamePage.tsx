import { Flex, Span, Textarea } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useState } from "react";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

const RegisterNamePage = () => {
  const nav = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];
  const [input, setInput] = useState("");

  return (
    <Flex
      direction="column"
      minH="100dvh"
      pt="calc(env(safe-area-inset-top, 0px) + 50px)"
      pb="calc(env(safe-area-inset-bottom,0px) + 20px)"
      pl={"32px"}
      pr={"32px"}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Span fontSize="32px" lineHeight="40px" color="black">
        {t.registerName.hello}
      </Span>

      <Span fontSize="18px" lineHeight="24px" color="#525866" pt={2}>
        {t.registerName.whatShouldWeCallYou}
      </Span>

      <Textarea
        value={input}
        mt={10}
        w="full"
        placeholder={t.registerName.usernamePlaceholder}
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
        {t.registerName.next}
      </SbfButton>
    </Flex>
  );
};

export default RegisterNamePage;
