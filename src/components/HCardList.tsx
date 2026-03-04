import { Box, Stack, Text } from "@chakra-ui/react";
import HorizontalCard from "./HorizontalCard";
import { SbfButton } from "./SbfButton";

const HCardList = (props: any) => {
  const { title = "Discover the Destinations ", data = [] } = props;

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
    <Box>
      <Stack mb={"24px"}>
        <Text fontSize={"17px"} fontWeight={"590"}>
          {title}
        </Text>
      </Stack>

      {/* List */}
      {data.map((item: any, index: number) => (
        <Box key={item.id} p={2} w={"100%"}>
          <HorizontalCard
            title={item.title}
            description={item.desc}
            imgSrc={item.imgSrc}
            backgroundColor={bgColors[index]}
          />
        </Box>
      ))}

      {/* Butn */}
      <SbfButton size="md" width={"100%"} mt={"24px"} mb={'32px'} variant={"secondary"} borderColor={"#161616"}>
        Explore All Destinations{" "}
      </SbfButton>
    </Box>
  );
};

export default HCardList;
