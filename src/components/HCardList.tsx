import { Box, Stack, Text } from "@chakra-ui/react";
import HorizontalCard from "./HorizontalCard";
import { SbfButton } from "./SbfButton";
import { useNavigate } from "react-router-dom";

type HCardItem = {
  id: string | number;
  title: string;
  desc: string;
  imgSrc?: string;
};

type HCardListProps = {
  title?: string;
  data?: HCardItem[];
  exploreAllLabel?: string;
  dir?: "ltr" | "rtl";
  cardFallbackTitle?: string;
  cardFallbackDescription?: string;
};

const HCardList = ({
  title = "Discover the Destinations",
  data = [],
  exploreAllLabel = "Explore All Destinations",
  dir = "ltr",
  cardFallbackTitle = "WADI HANIFAH",
  cardFallbackDescription = "It covers a distance of 13.4 km from Al-Olab Dam (north) to Jeddah Road",
}: HCardListProps) => {
  const navigate = useNavigate();
  const isRTL = dir === "rtl";

  const bgColors = [
    "#03C1F2",
    "#A2C96D",
    "#9BD5E0",
    "#F2B5A9",
    "#F2B5A9",
    "#F2B5A9",
    "#F2B5A9",
    "#F2B5A9",
    "#F2B5A9",
    "#F2B5A9",
  ];

  return (
    <Box dir={dir}>
      <Stack mb="24px">
        <Text
          fontSize="17px"
          fontWeight="590"
          textAlign={isRTL ? "right" : "left"}
        >
          {title}
        </Text>
      </Stack>

      {data.map((item, index) => (
        <Box key={item.id} p={2} w="100%">
          <HorizontalCard
            title={item.title}
            description={item.desc}
            imgSrc={item.imgSrc}
            backgroundColor={bgColors[index % bgColors.length]}
            dir={dir}
            fallbackTitle={cardFallbackTitle}
            fallbackDescription={cardFallbackDescription}
          />
        </Box>
      ))}

      <SbfButton
        size="md"
        width="100%"
        mt="24px"
        mb="32px"
        variant="secondary"
        borderColor="#161616"
        onClick={() => navigate("/all-destinations")}
      >
        {exploreAllLabel}
      </SbfButton>
    </Box>
  );
};

export default HCardList;
