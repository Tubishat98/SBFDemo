import { Card, HStack, Image, Text, VStack, Box, Button } from "@chakra-ui/react";
import { useUser } from "../context/UserContext";
import { translations } from "../locales";
import { useState } from "react";
import { checkInToEvent } from "../services/backend-requests";
import { toaster } from "./ui/toaster";

type TicketCardProps = {
  title: string;
  eventId: string;
  registrationId: string;
  checkInId: string;
  subtitle: string;
  date: string;
  location: string;
  imageUrl: string;
  qrUrl: string;
  refetchEvents: () => Promise<void>;
};

const TicketCard = ({
  title,
  eventId,
  registrationId,
  checkInId,
  subtitle,
  date,
  location,
  imageUrl,
  qrUrl,
  refetchEvents,
}: TicketCardProps) => {
  const { data: user, language, dir, isRTL } = useUser();
  const t = translations[language];

  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const isCheckedIn = Boolean(checkInId);

  const checkInToThisEvent = async () => {
    if (!user?.id || !eventId || !registrationId) return;
    setIsCheckingIn(true);
    try {
      const result = await checkInToEvent(user.id, eventId, registrationId);
      debugger;
      if (!result.Success) {
        toaster.create({
          title: "Error",
          description: result.Message,
          type: "error",
        });
      }
    } catch(error: any) {
      setIsCheckingIn(false);
      toaster.create({
        title: "Error",
        description: error.message,
        type: "error",
      });
    }
    await refetchEvents();
    setIsCheckingIn(false);
  }

  return (
    <Card.Root
      overflow="hidden"
      borderRadius="28px"
      bg="white"
      w="100%"
      maxW="100%"
      border="none"
      outline="none"
      dir={dir}
    >
      <Box position="relative" h="260px" w="full">
        <Image src={imageUrl} alt={title} w="full" h="full" objectFit="cover" />

        <Box
          position="absolute"
          inset={0}
          bgGradient="to-b"
          gradientFrom="#00c9a100 25%"
          gradientTo="#bababa78"
        />

        <Box
          position="absolute"
          bottom="4"
          left="6"
          right="6"
          color="black"
          textAlign={isRTL ? "right" : "left"}
        >
          <Text fontSize="16px" fontWeight="800" lineHeight="24px">
            {title}
          </Text>
          <Text mt="1" fontSize="20px" fontWeight="600" lineHeight="24px">
            {subtitle}
          </Text>
        </Box>
      </Box>

      <Box
        position="absolute"
        top="260px"
        left="-10px"
        transform="translateY(-50%)"
        w="20px"
        h="20px"
        borderRadius="full"
        bg="#F5F5F5"
        zIndex={2}
      />
      <Box
        position="absolute"
        top="260px"
        right="-10px"
        transform="translateY(-50%)"
        w="20px"
        h="20px"
        borderRadius="full"
        bg="#F5F5F5"
        zIndex={2}
      />

      <Card.Body p="0">
        <HStack
          align="center"
          justify="space-between"
          bg="#FFFFFF"
          px="5"
          py="5"
          gap="4"
          flexDirection={isRTL ? "row-reverse" : "row"}
        >
          <VStack
            align={isRTL ? "end" : "start"}
            gap="3"
            flex="1"
          >
            <Text
              fontSize="16px"
              fontWeight="700"
              color="black"
              textAlign={isRTL ? "right" : "left"}
              w="100%"
            >
              {t.ticketCard.eventPass}
            </Text>

            <VStack align={isRTL ? "end" : "start"} gap="0" w="100%">
              <Text
                fontSize="12px"
                lineHeight="24px"
                color="#2B2B2B"
                textAlign={isRTL ? "right" : "left"}
                w="100%"
                pl="2px"
              >
                <Text as="span" fontWeight="700">
                  {t.ticketCard.when}
                </Text>{" "}
                <Text as="span" fontWeight="400">
                  {date}
                </Text>
              </Text>

              <Text
                fontSize="12px"
                lineHeight="24px"
                color="#2B2B2B"
                textAlign={isRTL ? "right" : "left"}
                w="100%"
                pl="2px"
              >
                <Text as="span" fontWeight="700">
                  {t.ticketCard.where}
                </Text>{" "}
                <Text as="span" fontWeight="400">
                  {location}
                </Text>
              </Text>
            </VStack>
            
            <Button
              width="75%"
              size="sm"
              variant={isCheckedIn ? "subtle" : "solid"}
              loading={isCheckingIn}
              disabled={isCheckedIn}
              onClick={checkInToThisEvent}
            >
              {isCheckedIn ? t.activities.checkedIn : t.activities.checkIn}
            </Button>
          </VStack>

          <Box
            flexShrink={0}
            w="110px"
            h="110px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Image
              src={qrUrl}
              alt={t.ticketCard.qrAlt}
              w="110px"
              h="110px"
              objectFit="contain"
            />
          </Box>
        </HStack>
      </Card.Body>
    </Card.Root>
  );
};

export default TicketCard;