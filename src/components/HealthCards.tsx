import { VStack, Text, SkeletonText } from "@chakra-ui/react";
import HealthStatCard, { type HealthStatCardProps } from "./HealthStatCard";
import ActivityCard from "./ActivityCard";
import { useUser } from "../context/UserContext";

type ActivityItem = {
  label: string;
  value: string | number;
  unit: string;
  color: string;
};

type HealthCardsProps = {
  title?: string;
  stats?: HealthStatCardProps[];
  activityItems?: ActivityItem[];
  dir?: "ltr" | "rtl";
};

const HealthCards = ({
  title,
  stats,
  activityItems,
  dir,
}: HealthCardsProps) => {
  const { isRTL } = useUser();
  const resolvedDir = dir ?? (isRTL ? "rtl" : "ltr");
  const isRtlLayout = resolvedDir === "rtl";

  return (
    <VStack align="stretch" w="100%" dir={resolvedDir}>
      <Text
        fontSize="20px"
        fontWeight="600"
        lineHeight="20px"
        color="black"
        pb={3}
        textAlign={isRtlLayout ? "right" : "left"}
      >
        {title ?? <SkeletonText noOfLines={1} width="200px" height="30px" mt="1em" />}
      </Text>

      <SkeletonText noOfLines={3} loading={!stats || !activityItems} height={stats ? undefined : "124px"}>
        {stats && activityItems && <>
          {stats.map((card, index) => (
            <HealthStatCard key={index} {...card} dir={resolvedDir} />
          ))}

          <ActivityCard items={activityItems} dir={resolvedDir} />
        </>}
      </SkeletonText>
    </VStack>
  );
};

export default HealthCards;
