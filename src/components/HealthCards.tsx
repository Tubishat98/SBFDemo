import { VStack, Text } from "@chakra-ui/react";
import HealthStatCard, { type HealthStatCardProps } from "./HealthStatCard";
import ActivityCard from "./ActivityCard";

type ActivityItem = {
  label: string;
  value: string | number;
  unit: string;
  color: string;
};

type HealthCardsProps = {
  title?: string;
  stats: HealthStatCardProps[];
  activityItems: ActivityItem[];
};

const HealthCards = ({
  title = "Your Health Data",
  stats,
  activityItems,
}: HealthCardsProps) => {
  return (
    <VStack align="stretch" gap="2" w="100%">
      <Text
        fontSize="20px"
        fontWeight="600"
        lineHeight={"20px"}
        color="black"
        pb={3}
      >
        {title}
      </Text>

      {stats.map((card, index) => (
        <HealthStatCard key={index} {...card} />
      ))}
      <ActivityCard items={activityItems} />
    </VStack>
  );
};

export default HealthCards;
