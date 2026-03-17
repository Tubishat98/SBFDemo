import { Card, HStack, Image, Text, VStack, Box } from "@chakra-ui/react";
import { useUser } from "../context/UserContext";
import { translations } from "../locales";

type TicketCardProps = {
  title: string;
  subtitle: string;
  date: string;
  location: string;
  imageUrl: string;
  qrUrl: string;
};

const TicketCard = ({
  title,
  subtitle,
  date,
  location,
  imageUrl,
  qrUrl,
}: TicketCardProps) => {
  const { language, isRTL } = useUser();
  const t = translations[language];
  const dir = isRTL ? "rtl" : "ltr";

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
          gradientFrom="#374CBF1A"
          gradientTo="#344BAF"
        />

        <Box
          position="absolute"
          bottom="6"
          left="6"
          right="6"
          color="white"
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
          bg="#F8F8F8"
          px="5"
          py="5"
          gap="4"
          flexDirection={isRTL ? "row-reverse" : "row"}
        >
          <VStack
            align={isRTL ? "end" : "start"}
            gap="4"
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

            <VStack align={isRTL ? "end" : "start"} gap="2" w="100%">
              <Text
                fontSize="12px"
                lineHeight="24px"
                color="#2B2B2B"
                textAlign={isRTL ? "right" : "left"}
                w="100%"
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
              >
                <Text as="span" fontWeight="700">
                  {t.ticketCard.where}
                </Text>{" "}
                <Text as="span" fontWeight="400">
                  {location}
                </Text>
              </Text>
            </VStack>
          </VStack>

          <Box
            flexShrink={0}
            w="92px"
            h="92px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Image
              src={qrUrl}
              alt={t.ticketCard.qrAlt}
              w="92px"
              h="92px"
              objectFit="contain"
            />
          </Box>
        </HStack>
      </Card.Body>
    </Card.Root>
  );
};

export default TicketCard;