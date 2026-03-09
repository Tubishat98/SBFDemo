import { Box, HStack, Text, VStack } from "@chakra-ui/react";

type ActivityItem = {
  label: string;
  value: string | number;
  unit: string;
  color: string;
};

type ActivityCardProps = {
  title?: string;
  items: ActivityItem[];
};

const ActivityRings = () => {
  return (
    <Box position="relative" w="110px" h="110px">
      <Box
        position="absolute"
        inset="0"
        borderRadius="full"
        border="10px solid transparent"
        borderTopColor="#EF6B4C"
        borderRightColor="#EF6B4C"
        borderBottomColor="#EF6B4C"
        transform="rotate(18deg)"
      />
      <Box
        position="absolute"
        top="12px"
        left="12px"
        right="12px"
        bottom="12px"
        borderRadius="full"
        border="10px solid transparent"
        borderTopColor="#46A84A"
        borderRightColor="#46A84A"
        borderBottomColor="#46A84A"
        transform="rotate(30deg)"
      />
      <Box
        position="absolute"
        top="24px"
        left="24px"
        right="24px"
        bottom="24px"
        borderRadius="full"
        border="10px solid transparent"
        borderTopColor="#12ABC3"
        borderLeftColor="#12ABC3"
        borderBottomColor="#12ABC3"
        transform="rotate(-20deg)"
      />
    </Box>
  );
};

const ActivityCard = ({ title = "Activity", items }: ActivityCardProps) => {
  return (
    <Box
      bg="#F4F4F4"
      borderRadius="32px"
      px="8"
      py="7"
      minH="245px"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      boxShadow="0 18px 35px rgba(0,0,0,0.28)"
    >
      <Text color="black" fontSize="2xl" fontWeight="800">
        {title}
      </Text>

      <HStack justify="space-between" align="end" gap="6">
        <HStack gap="8" align="end" flex="1" flexWrap="wrap">
          {items.map((item, index) => (
            <VStack key={index} align="start" gap="1">
              <Text color="#596070" fontSize="16px" fontWeight="600">
                {item.label}
              </Text>

              <HStack gap="1.5" align="end">
                <Text
                  color={item.color}
                  fontSize="64px"
                  lineHeight="0.9"
                  fontWeight="700"
                >
                  {item.value}
                </Text>
                <Text color="#596070" fontSize="22px" fontWeight="500" mb="2">
                  {item.unit}
                </Text>
              </HStack>
            </VStack>
          ))}
        </HStack>

        <Box flexShrink={0}>
          <ActivityRings />
        </Box>
      </HStack>
    </Box>
  );
};

export default ActivityCard;
