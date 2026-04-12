import {
  Badge,
  Box,
  Flex,
  Grid,
  GridItem,
  HStack,
  Image,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";
import type { EventDetailsResponse } from "../../model/Events";
import { useMemo, useState } from "react";
import { registerToEvent, useEventRegistered } from "../../services/backend-requests";
import { toaster } from "../../components/ui/toaster";

const infoCardStyle = {
  borderRadius: "16px",
  border: "1px solid",
  borderColor: "#E2E8F0",
  bg: "white",
  p: "16px",
  boxShadow: "0px 7px 15px -6px #0000001F",
};

const ActivitiesPage = () => {
  document.body.style.background = "#F7FAFC";
  
  const event = useLoaderData<EventDetailsResponse>();
  const navigate = useNavigate();
  const { language, isRTL, data: user } = useUser();
  const t = translations[language];
  const { data: registration, refetch: refetchRegistration } = useEventRegistered(user?.id, event.EventId);
  const [isRegistering, setIsRegistering] = useState(false);

  const activity = useMemo(() => {
    return {
      ...event,
      difficulty: "Beginner Friendly",
      location: "Boulevard Track, Riyadh",
      date: "Friday, 7:00 AM",
      duration: "45 mins",
      distance: "4.2 km",
      attendees: 38,
      host: "Move Riyadh Club",
      price: "Free",
      rating: 4.8,
      highlights: [
        "Guided warm-up and cool-down",
        "Friendly group pace for all levels",
        "Hydration station available",
        "Great for meeting fellow runners",
      ],
      schedule: [
        { time: "6:45 AM", title: "Check-in opens" },
        { time: "7:00 AM", title: "Warm-up and briefing" },
        { time: "7:10 AM", title: "Group jog begins" },
        { time: "7:45 AM", title: "Stretching and wrap-up" },
      ],
      requirements: [
        "Wear comfortable sportswear",
        "Bring water or a reusable bottle",
        "Arrive 10-15 minutes early",
        "Suitable for ages 16+",
      ],
      meetingPoint: "Main entrance of Boulevard Track, beside the information kiosk.",
    }
  }, [event])

  const registerToThisEvent = async () => {
    if (!user?.id || !event.EventId) return;
    setIsRegistering(true);
    try {
      const result = await registerToEvent(user.id, event.EventId);
      if (!result.Success) {
        toaster.create({
          title: "Error",
          description: result.Message,
          type: "error",
        });
      }
    } catch(error: any) {
      setIsRegistering(false);
      toaster.create({
        title: "Error",
        description: error.message,
        type: "error",
      });
    }
    await refetchRegistration();
    setIsRegistering(false);
  }

  return (
    <Box
      bg="#F7FAFC"
      minH="100vh"
      pb="120px"
      dir={isRTL ? "rtl" : "ltr"}
      pt="calc(env(safe-area-inset-top))"
    >
      <Box
        maxW="1200px"
        mx="auto"
        px={{ base: "20px", md: "40px", lg: "60px" }}
        pt="24px"
      >
        <Text
          onClick={() => navigate(-1)}
          cursor="pointer"
          color="#4A5568"
          fontSize="14px"
          mb="16px"
          width="fit-content"
          textAlign={"center"}
        >
          {isRTL ? `→ ${t.activities.back} ` : `← ${t.activities.back}`}
        </Text>

        <Grid templateColumns={{ base: "1fr", lg: "1.5fr 0.9fr" }} gap="24px">
          <GridItem>
            <Box
              bg="white"
              borderRadius="24px"
              overflow="hidden"
              boxShadow="0px 7px 15px -6px #0000001F"
            >
              <Box position="relative" h={{ base: "260px", md: "360px" }}>
                <Image
                  src={activity.EventImageUrl}
                  alt={activity.Name}
                  w="100%"
                  h="100%"
                  objectFit="cover"
                />

                <Box
                  position="absolute"
                  inset={0}
                  bg="linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.48) 100%)"
                />

                <Stack
                  position="absolute"
                  left={{ base: "16px", md: "24px" }}
                  right={{ base: "16px", md: "24px" }}
                  bottom={{ base: "16px", md: "24px" }}
                  gap="12px"
                >
                  <HStack wrap="wrap">
                    <Badge
                      bg="whiteAlpha.900"
                      color="black"
                      px="10px"
                      py="4px"
                      borderRadius="full"
                    >
                      {activity.EventType}
                    </Badge>
                    <Badge
                      bg="whiteAlpha.900"
                      color="black"
                      px="10px"
                      py="4px"
                      borderRadius="full"
                    >
                      {activity.difficulty}
                    </Badge>
                    <Badge
                      bg="whiteAlpha.900"
                      color="black"
                      px="10px"
                      py="4px"
                      borderRadius="full"
                    >
                      ⭐ {activity.rating}
                    </Badge>
                  </HStack>

                  <Text
                    color="white"
                    fontWeight="700"
                    fontSize={{ base: "26px", md: "36px" }}
                    lineHeight="1.15"
                  >
                    {activity.Name}
                  </Text>

                  <Text
                    color="whiteAlpha.900"
                    fontSize={{ base: "14px", md: "16px" }}
                  >
                    {activity.location}
                  </Text>
                </Stack>
              </Box>

              <Box p={{ base: "18px", md: "24px" }}>
                <Grid
                  templateColumns={{
                    base: "repeat(2, 1fr)",
                    md: "repeat(4, 1fr)",
                  }}
                  gap="12px"
                >
                  <Box {...infoCardStyle}>
                    <Text fontSize="12px" color="#718096">
                      {t.activities.dateTime}
                    </Text>
                    <Text fontWeight="600" mt="6px">
                      {activity.date}
                    </Text>
                  </Box>

                  <Box {...infoCardStyle}>
                    <Text fontSize="12px" color="#718096">
                      {t.activities.duration}
                    </Text>
                    <Text fontWeight="600" mt="6px">
                      {activity.duration}
                    </Text>
                  </Box>

                  <Box {...infoCardStyle}>
                    <Text fontSize="12px" color="#718096">
                      {t.activities.distance}
                    </Text>
                    <Text fontWeight="600" mt="6px">
                      {activity.distance}
                    </Text>
                  </Box>

                  <Box {...infoCardStyle}>
                    <Text fontSize="12px" color="#718096">
                      {t.activities.joining}
                    </Text>
                    <Text fontWeight="600" mt="6px">
                      {activity.attendees} {t.activities.people}
                    </Text>
                  </Box>
                </Grid>

                <Grid
                  templateColumns={{ base: "1fr", md: "1fr 1fr" }}
                  gap="16px"
                  mt="20px"
                >
                  <Box {...infoCardStyle}>
                    <Text fontSize="18px" fontWeight="700" mb="10px">
                      {t.activities.about}
                    </Text>
                    <Text color="#4A5568" lineHeight="1.8">
                      {activity.Description}
                    </Text>
                  </Box>

                  <Box {...infoCardStyle}>
                    <Text fontSize="18px" fontWeight="700" mb="10px">
                      {t.activities.highlights}
                    </Text>
                    <Stack gap="10px">
                      {activity.highlights.map((item, index) => (
                        <Flex key={index} align="start" gap="10px">
                          <Box
                            mt="7px"
                            minW="8px"
                            h="8px"
                            borderRadius="full"
                            bg="#3182CE"
                          />
                          <Text color="#4A5568">{item}</Text>
                        </Flex>
                      ))}
                    </Stack>
                  </Box>
                </Grid>

                <Grid
                  templateColumns={{ base: "1fr", md: "1fr 1fr" }}
                  gap="16px"
                  mt="16px"
                >
                  <Box {...infoCardStyle}>
                    <Text fontSize="18px" fontWeight="700" mb="12px">
                      {t.activities.schedule}
                    </Text>
                    <Stack gap="12px">
                      {activity.schedule.map((item, index) => (
                        <Box key={index}>
                          <Flex
                            justify="space-between"
                            align="center"
                            gap="14px"
                          >
                            <Text fontWeight="600">{item.title}</Text>
                            <Text color="#718096" whiteSpace="nowrap">
                              {item.time}
                            </Text>
                          </Flex>
                          {index !== activity.schedule.length - 1 && (
                            <Separator mt="12px" />
                          )}
                        </Box>
                      ))}
                    </Stack>
                  </Box>

                  <Box {...infoCardStyle}>
                    <Text fontSize="18px" fontWeight="700" mb="12px">
                      {t.activities.whatYouNeed}
                    </Text>
                    <Stack gap="10px" mb="18px">
                      {activity.requirements.map((item, index) => (
                        <Flex key={index} align="start" gap="10px">
                          <Box
                            mt="7px"
                            minW="8px"
                            h="8px"
                            borderRadius="full"
                            bg="#38A169"
                          />
                          <Text color="#4A5568">{item}</Text>
                        </Flex>
                      ))}
                    </Stack>

                    <Separator mb="18px" />

                    <Text fontSize="14px" color="#718096" mb="6px">
                      {t.activities.meetingPoint}
                    </Text>
                    <Text fontWeight="600" color="#2D3748">
                      {activity.meetingPoint}
                    </Text>
                  </Box>
                </Grid>
              </Box>
            </Box>
          </GridItem>

          <GridItem>
            <Stack gap="16px" position={{ lg: "sticky" }} top={{ lg: "24px" }}>
              <Box {...infoCardStyle} p="20px">
                <Text fontSize="22px" fontWeight="700">
                  {activity.price}
                </Text>
                <Text color="#718096" mt="4px" mb="18px">
                  {t.activities.hostedBy} {activity.host}
                </Text>

                <Stack gap="12px" mb="18px">
                  <Flex justify="space-between">
                    <Text color="#718096">{t.activities.category}</Text>
                    <Text fontWeight="600">{activity.EventType}</Text>
                  </Flex>
                  <Flex justify="space-between">
                    <Text color="#718096">{t.activities.difficulty}</Text>
                    <Text fontWeight="600">{activity.difficulty}</Text>
                  </Flex>
                  <Flex justify="space-between">
                    <Text color="#718096">{t.activities.location}</Text>
                    <Text
                      fontWeight="600"
                      textAlign={isRTL ? "left" : "right"}
                      maxW="180px"
                    >
                      {activity.location}
                    </Text>
                  </Flex>
                </Stack>

                {!registration?.IsRegistered ? <>
                  <SbfButton width="100%" size="md" isLoading={isRegistering} onClick={() => registerToThisEvent()}>
                    {t.activities.joinActivity}
                  </SbfButton>

                  <Box h="10px" />

                  <SbfButton width="100%" size="md" variant="secondary">
                    {t.activities.saveForLater}
                  </SbfButton>
                </> : <>
                  <SbfButton width="100%" size="md" isDisabled={true} variant="secondary">
                    {t.activities.activityJoined}
                  </SbfButton>
                </>}
              </Box>

              <Box {...infoCardStyle} p="20px">
                <Text fontSize="18px" fontWeight="700" mb="12px">
                  {t.activities.organizer}
                </Text>
                <Text fontWeight="600">{activity.host}</Text>
                <Text color="#718096" mt="8px" lineHeight="1.7">
                  {t.activities.organizerDescription}
                </Text>
              </Box>

              <Box {...infoCardStyle} p="20px">
                <Text fontSize="18px" fontWeight="700" mb="12px">
                  {t.activities.goodToKnow}
                </Text>
                <Stack gap="10px">
                  <Text color="#4A5568">
                    • {t.activities.tips.cancellation}
                  </Text>
                  <Text color="#4A5568">• {t.activities.tips.arriveEarly}</Text>
                  <Text color="#4A5568">
                    • {t.activities.tips.bringShoesAndWater}
                  </Text>
                </Stack>
              </Box>
            </Stack>
          </GridItem>
        </Grid>
      </Box>
    </Box>
  );
};

export default ActivitiesPage;
