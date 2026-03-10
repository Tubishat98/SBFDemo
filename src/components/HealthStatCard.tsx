import { Box, HStack, Text } from "@chakra-ui/react";

type MiniBarsProps = {
  bars?: number[];
  color?: string;
};

const MiniBars = ({
  bars = [24, 36, 20, 32, 40, 26, 32],
  color = "whiteAlpha.700",
}: MiniBarsProps) => {
  return (
    <HStack align="end" gap="1">
      {bars.map((height, index) => (
        <Box
          key={index}
          w="10px"
          h={`${height}px`}
          borderRadius="3px"
          bg={index === bars.length - 1 ? "white" : color}
        />
      ))}
    </HStack>
  );
};

type HeartBarsProps = {
  bars?: number[];
};

const HeartBars = ({ bars = [38, 52, 34, 24] }: HeartBarsProps) => {
  return (
    <HStack align="center" gap="1">
      {bars.map((height, index) => (
        <Box
          key={index}
          w={index === bars.length - 1 ? "12px" : "10px"}
          h={`${height}px`}
          borderRadius="3px"
          bg={index === bars.length - 1 ? "whiteAlpha.700" : "whiteAlpha.500"}
          position="relative"
        >
          {index === bars.length - 1 && (
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%)"
              w="6px"
              h="6px"
              borderRadius="full"
              bg="white"
            />
          )}
        </Box>
      ))}
    </HStack>
  );
};

export type HealthStatCardProps = {
  title: string;
  value: string | number;
  unit: string;
  bg: string;
  chartType?: "steps" | "heart";
  bars?: number[];
};

const HealthStatCard = ({
  title,
  value,
  unit,
  bg,
  chartType = "steps",
  bars,
}: HealthStatCardProps) => {
  return (
    <Box
      bg={bg}
      borderRadius="20px"
      px="5"
      py="3"
      h={"122px"}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      boxShadow="0 6px 16px #0000001F"
      mb={'3px'}

    >
      <Text color="white" fontSize="15px" lineHeight={"22px"} fontWeight="600">
        {title}
      </Text>

      <HStack justify="space-between" align="end" gap="6">
        <HStack gap="2" align="end" flexWrap="wrap">
          <Text
            color="white"
            fontSize="32px"
            lineHeight="32px"
            fontWeight="600"
          >
            {value}
          </Text>
          <Text
            color="white"
            fontSize="15px"
            lineHeight={"22px"}
            fontWeight="600"
            mt="auto"
          >
            {unit}
          </Text>
        </HStack>

        <Box pb="2">
          {chartType === "heart" ? (
            <HeartBars bars={bars} />
          ) : (
            <MiniBars bars={bars} />
          )}
        </Box>
      </HStack>
    </Box>
  );
};

export default HealthStatCard;
