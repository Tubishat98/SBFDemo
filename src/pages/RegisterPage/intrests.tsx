import { Box, Button, Flex, Text, Wrap, WrapItem } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

const MIN_SELECTION = 3;

export default function ChooseInterestsPage() {
  const nav = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];

  const INTERESTS = t.chooseInterests.interests;

  const [selected, setSelected] = useState<string[]>([]);
  const canContinue = selected.length >= MIN_SELECTION;

  const toggle = (label: string) => {
    setSelected((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  };

  return (
    <Flex
      direction="column"
      h="100dvh"
      bg="white"
      pt="calc(env(safe-area-inset-top) + 40px)"
      pb="calc(env(safe-area-inset-bottom) + 16px)"
      px="20px"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Text fontSize="26px" fontWeight="600" lineHeight="32px" color="black">
        {t.chooseInterests.title}
      </Text>

      <Text mt={2} fontSize="14px" lineHeight="20px" color="blackAlpha.700">
        {t.chooseInterests.subtitle.replace("{count}", String(MIN_SELECTION))}
      </Text>

      <Box mt={5} flex="1">
        <Wrap spaceX="8px" justify="center">
          {INTERESTS.map((label) => {
            const isOn = selected.includes(label);

            return (
              <WrapItem key={label}>
                <Button
                  onClick={() => toggle(label)}
                  px={7}
                  h="60px"
                  borderRadius="14px"
                  fontSize="18px"
                  fontWeight="600"
                  bg={isOn ? "#D9EAF7" : "#E6EAEE"}
                  color="black"
                  _hover={{ bg: isOn ? "#D1E6F6" : "#DEE3E8" }}
                  _active={{ transform: "scale(0.98)" }}
                  border={isOn ? "2px solid #1D7FB8" : "2px solid transparent"}
                >
                  {label}
                </Button>
              </WrapItem>
            );
          })}
        </Wrap>
      </Box>

      <SbfButton
        variant="primary"
        w="full"
        h="56px"
        borderRadius="16px"
        onClick={() => nav("/home")}
        isDisabled={!canContinue}
      >
        {t.chooseInterests.next}
      </SbfButton>
    </Flex>
  );
}
