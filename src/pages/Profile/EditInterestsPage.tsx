import { Box, Button, Flex, IconButton, Text, Wrap, WrapItem } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";
import LoadingScreen from "../../components/LoadingScreen";
import { updateUserInterests } from "../../services/backend-requests";
import { MdArrowBackIos } from "react-icons/md";

const MIN_SELECTION = 3;

const EditInterestsPage = () => {
  document.body.style.background = "#ffffff";

  const nav = useNavigate();
  const { data: user, isLoading: userIsLoading, refetch: refetchUser, language, isRTL } = useUser();
  const t = translations[language];

  const [selectionChanged, setSelectionChanged] = useState<boolean>(false);
  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);

  const INTERESTS = useMemo(() => Object.entries(t.chooseInterests.interests), [t.chooseInterests.interests]);
  const [selected, setSelected] = useState<string[]>([]);
  useEffect(() => {
    if (!user?.intrests) return;
    setSelected(user.intrests.map(i => String(i.Id)));
  }, [user?.intrests]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
    setSelectionChanged(true);
  };

  const handleSave = async () => {
    setFormSubmitting(true);
    const interestIds = selected.map(id => Number(id));
    console.log("saving", selected);
    await updateUserInterests(interestIds);
    refetchUser();
    setFormSubmitting(false);
    nav(-1);
  }

  return (
    <Flex
      direction="column"
      minH="100%"
      bg="white"
      pt="calc(env(safe-area-inset-top, 0px) + 20px)"
      pb="calc(env(safe-area-inset-bottom,0px))"
      px="32px"
      gap="12px"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <IconButton variant="ghost" width="100%" justifyContent="start" mb="10px" onClick={() => nav(-1)}>
        <MdArrowBackIos />
      </IconButton>

      <Text fontSize="26px" fontWeight="600" lineHeight="32px" color="black">
        {t.chooseInterests.updateInterests}
      </Text>

      <Text mt={2} fontSize="14px" lineHeight="20px" color="blackAlpha.700">
        {t.chooseInterests.subtitle.replace("{count}", String(MIN_SELECTION))}
      </Text>

      <Box mt={5} flex="1">
        <Wrap spaceX="2px" justify="center">
          {userIsLoading ? (
            <div style={{ paddingTop: "60px" }}><LoadingScreen /></div>
          ) : (
            INTERESTS.map(([id, label]) => {
              const isOn = selected.includes(id);

              return (
                <WrapItem key={label}>
                  <Button
                    onClick={() => toggle(id)}
                    px={5}
                    h="50px"
                    borderRadius="14px"
                    fontSize="16px"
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
            })
          )}
        </Wrap>
      </Box>

      <SbfButton
        variant="primary"
        mt="auto"
        onClick={handleSave}
        isLoading={formSubmitting}
        isDisabled={!selectionChanged}
      >
        {t.saveChanges}
      </SbfButton>
    </Flex>
  );
};

export default EditInterestsPage;
