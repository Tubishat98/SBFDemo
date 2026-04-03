import { Box, HStack, SkeletonText, Text, VStack } from "@chakra-ui/react";

type ActivityItem = {
  label: string;
  value: string | number;
  unit: string;
  color: string;
};

type ActivityCardProps = {
  title?: string;
  items: ActivityItem[];
  dir?: "ltr" | "rtl";
};

type ActivityRingsProps = {
  move: number;
  moveGoal: number;
  exercise: number;
  exerciseGoal: number;
  stand: number;
  standGoal: number;
};

const ActivityRings = ({
  move,
  moveGoal,
  exercise,
  exerciseGoal,
  stand,
  standGoal,
}: ActivityRingsProps) => {
  const size = 72;
  const stroke = 6;
  const center = size / 2;

  const rings = [
    {
      radius: 30,
      color: "#F36C52",
      progress: Math.min(move / moveGoal, 1),
    },
    {
      radius: 22,
      color: "#51AA4F",
      progress: Math.min(exercise / exerciseGoal, 1),
    },
    {
      radius: 14,
      color: "#00B6C9",
      progress: Math.min(stand / standGoal, 1),
    },
  ];

  return (
    <Box w={`${size}px`} h={`${size}px`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {rings.map((ring, index) => {
          const circumference = 2 * Math.PI * ring.radius;
          const dashOffset = circumference * (1 - ring.progress);

          return (
            <g key={index} transform={`rotate(-90 ${center} ${center})`}>
              <circle
                cx={center}
                cy={center}
                r={ring.radius}
                fill="none"
                stroke="#E6E6E6"
                strokeWidth={stroke}
              />
              <circle
                cx={center}
                cy={center}
                r={ring.radius}
                fill="none"
                stroke={ring.color}
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </g>
          );
        })}
      </svg>
    </Box>
  );
};

const ActivityCard = ({
  title = "Activity",
  items,
  dir = "ltr",
}: ActivityCardProps) => {
  const isRTL = dir === "rtl";

  return (
    <Box
      bg="#F4F4F4"
      borderRadius="20px"
      px="5"
      pt="3"
      h="122px"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      boxShadow="0 6px 16px #0000001F"
      dir={dir}
    >
      <Text
        color="#000000"
        fontSize="15px"
        lineHeight="22px"
        fontWeight="600"
        textAlign={isRTL ? "right" : "left"}
      >
        {title}
      </Text>

      <HStack
        justify="space-between"
        align="center"
        gap={3}
        flexDirection={isRTL ? "row-reverse" : "row"}
      >
        <HStack
          align="end"
          flex="1"
          flexWrap="wrap"
          gap={3}
          justify={isRTL ? "flex-end" : "flex-start"}
        >
          {items.map((item, index) => (
            <VStack key={index} align={isRTL ? "end" : "start"} gap="1">
              <Text
                color="#525866"
                fontSize="10px"
                lineHeight="14px"
                fontWeight="600"
                textAlign={isRTL ? "right" : "left"}
              >
                {item.label ?? <SkeletonText noOfLines={1} />}
              </Text>

              <HStack
                gap="1.5"
                align="end"
                flexDirection={isRTL ? "row-reverse" : "row"}
              >
                <Text
                  color={item.color}
                  fontSize="32px"
                  lineHeight="32px"
                  fontWeight="600"
                >
                  {item.value}
                </Text>
                <Text
                  color="#525866"
                  fontSize="15px"
                  lineHeight="22px"
                  fontWeight="500"
                  mt="auto"
                >
                  {item.unit ?? <SkeletonText noOfLines={1} />}
                </Text>
              </HStack>
            </VStack>
          ))}
        </HStack>

        <Box pb={3}>
          <ActivityRings
            move={Number(items[0]?.value ?? 0)}
            moveGoal={1200}
            exercise={Number(items[1]?.value ?? 0)}
            exerciseGoal={15}
            stand={Number(items[2]?.value ?? 0)}
            standGoal={6}
          />
        </Box>
      </HStack>
    </Box>
  );
};

export default ActivityCard;
