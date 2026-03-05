import { Box, Button, Flex, Text, Wrap, WrapItem } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";

const INTERESTS = [
  "Cycling",
  "Running",
  "Gym & Training",
  "Nutrition",
  "Yoga & Stretching",
  "Riding",
  "Outdoor",
  "Healthy Living",
  "Family & Kids Activities",
  "Community Events",
  "Group Activities",
  "Tennis",
  "Recovery & Wellness",
];

const MIN_SELECTION = 3;

const ChooseInterestsPage = () => {
  const nav = useNavigate();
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
      minH="100vh"
      bg="white"
      pt="calc(env(safe-area-inset-top) + 50px)"
      pb="calc(env(safe-area-inset-bottom))"
      pl={"32px"}
      pr={"32px"}
    >
      {/* Title */}
      <Text fontSize="32px" fontWeight="500" lineHeight="40px" color="black">
        Choose interests
      </Text>
      <Text
        mt={4}
        fontSize="18px"
        lineHeight="24px"
        fontWeight={"400"}
        color="blackAlpha.800"
      >
        As much as you like, minimum {MIN_SELECTION}
      </Text>

      <Box mt={10} flex="1">
        <Wrap spaceX="5px" spaceY={"5px"} justify="center">
          {INTERESTS.map((label) => {
            const isOn = selected.includes(label);
            return (
              <WrapItem key={label}>
                <Button
                  onClick={() => toggle(label)}
                  px={8}
                  h="56px"
                  borderRadius="16px"
                  fontSize="24px"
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

      <Box pt={4} position="sticky" bottom="0" bg="white">
        <SbfButton
          variant="primary"
          w="full"
          h="64px"
          borderRadius="18px"
          onClick={() => nav("/home")}
          isDisabled={!canContinue}
        >
          Next
        </SbfButton>
      </Box>
    </Flex>
  );
};

export default ChooseInterestsPage;
