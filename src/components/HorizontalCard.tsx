import { Box, Card, Image } from "@chakra-ui/react";

type HorizontalCardProps = {
  title?: string;
  description?: string;
  imgSrc?: string;
  backgroundColor?: string;
  dir?: "ltr" | "rtl";
  fallbackTitle?: string;
  fallbackDescription?: string;
};

const HorizontalCard = ({
  title,
  description,
  imgSrc = "",
  backgroundColor = "#03C1F2",
  dir = "ltr",
  fallbackTitle = "WADI HANIFAH",
  fallbackDescription = "It covers a distance of 13.4 km from Al-Olab Dam (north) to Jeddah Road",
}: HorizontalCardProps) => {
  const isRTL = dir === "rtl";

  return (
    <Card.Root
      flexDirection={isRTL ? "row-reverse" : "row"}
      overflow="hidden"
      borderRadius="12px"
      p={0}
      backgroundColor={backgroundColor}
      boxShadow="0px 7px 15px -6px #0000001F"
      dir={dir}
    >
      <Image
        objectFit="cover"
        maxW="86px"
        src={imgSrc}
        alt={title || fallbackTitle}
      />

      <Box py="11px" flex="1">
        <Card.Body p="11px">
          <Card.Title mb="2" color="white" textAlign={isRTL ? "right" : "left"}>
            {title || fallbackTitle}
          </Card.Title>

          <Card.Description color="white" textAlign={isRTL ? "right" : "left"}>
            {description || fallbackDescription}
          </Card.Description>
        </Card.Body>
      </Box>
    </Card.Root>
  );
};

export default HorizontalCard;
