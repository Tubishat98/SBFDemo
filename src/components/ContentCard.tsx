import { Card, Image, Box, Badge, Text, Flex } from "@chakra-ui/react";
import { SbfButton } from "./SbfButton";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { translations } from "../locales";

const ContentCard = (props: any) => {
  const { data } = props;
  const { isRTL, language } = useUser();
  const t = translations[language];
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate(`/activities/${data.id}`);
  };

  return (
    <Card.Root
      size="lg"
      boxShadow="0px 7px 15px -6px #0000001F"
      borderRadius="12px"
      border="none"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Card.Body p={0}>
        <Box
          height="163px"
          width="100%"
          position="relative"
          overflow="hidden"
          borderRadius="16px 16px 0 0"
        >
          <Image
            src={data.imgSrc}
            alt="Product image"
            objectFit="cover"
            height="100%"
            width="100%"
            borderRadius="16px 16px 0px 0px"
            loading="lazy"
            fetchPriority="high"
          />

          <Badge
            position="absolute"
            bottom="8px"
            insetInlineStart="8px"
            colorPalette="gray"
            px="1"
            py="0"
            borderRadius="md"
          >
            <Text fontSize="12px">{t.contentCard?.running || "Running"}</Text>
          </Badge>
        </Box>

        <Flex flexDir="column" alignItems="start" justify="space-between" p="12px" h="192px" textAlign={isRTL ? "right" : "left"}>
          <Text fontSize="16px" fontWeight="590">
            {data.title}
          </Text>

          <Text lineClamp={2} mt="10px" mb="16px">
            {data.desc}
          </Text>

          <Box flexGrow="1"></Box>

          <SbfButton size="sm" onClick={handleExplore}>
            {t.contentCard?.explore || "Explore"}
          </SbfButton>
        </Flex>
      </Card.Body>
    </Card.Root>
  );
};

export default ContentCard;
