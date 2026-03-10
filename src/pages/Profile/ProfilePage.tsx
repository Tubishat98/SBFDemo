import { Box } from "@chakra-ui/react";
import HeaderNavBar from "../../components/HeaderNavBar";
import CardsSlider from "../../components/CardsSlider";
import qrcode from "../../assets/images/qrcode.svg";
import redbull from "../../assets/images/redbull.png";
import UserStatusCard from "./ProfileComponents/UserStatusCard";
import HealthCards from "../../components/HealthCards";
import StayInTouch from "../../components/StayInTouch";
const ProfilePage = () => {
  const userInfo = {
    name: "John Doe",
    email: "",
    profilePic:
      "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
    profileCompletion: "60%",
    nextStep: "Update contact details",
    interests: [
      "Cycling",
      "Running",
      "Nutrition",
      "Yoga & Stretching",
      "Healthy Living",
      "Tennis",
      "Community Events",
      "Group Activities",
    ],
  };

  const tickets = [
    {
      title: "Red Bull BC One Cypher",
      subtitle: "Saudi Arabia 2025",
      date: "October 10",
      location: "Promenade",
      imageUrl: redbull,
      qrUrl: qrcode,
    },
    {
      title: "Red Bull BC One Cypher",
      subtitle: "Saudi Arabia 2025",
      date: "October 10",
      location: "Promenade",
      imageUrl: redbull,
      qrUrl: qrcode,
    },
    {
      title: "Red Bull BC One Cypher",
      subtitle: "Saudi Arabia 2025",
      date: "October 10",
      location: "Promenade",
      imageUrl: redbull,
      qrUrl: qrcode,
    },
  ];

  const stats = [
    {
      title: "Steps",
      value: 3278,
      unit: "Steps",
      bg: "#14B3C7",
      chartType: "steps" as const,
      bars: [38, 54, 32, 46, 58, 42, 50],
    },
    {
      title: "Heart Rate",
      value: 99,
      unit: "BPM",
      bg: "#F26D4F",
      chartType: "heart" as const,
      bars: [40, 62, 36, 24],
    },
  ];

  const activityItems = [
    { label: "Move", value: 450, unit: "cal", color: "#F36C52" },
    { label: "Exercise", value: 11, unit: "min", color: "#51AA4F" },
    { label: "Stand", value: 5, unit: "hr", color: "#00B6C9" },
  ];
  return (
    <>
      <HeaderNavBar title={userInfo.name} action="menu" mb={"29px"} />

      <Box w={"100%"} px={"20px"} mb={"32px"}>
        <UserStatusCard user={userInfo} />
      </Box>

      <Box w={"100%"} ps={{ base: "20px", md: "100px" }}>
        <CardsSlider
          title={"Your Tickets"}
          type={"ticket"}
          data={tickets}
          titleFontSize={"20px"}
        />
      </Box>
      <Box px={"20px"} py={2}>
        <HealthCards stats={stats} activityItems={activityItems} />

        {/* Stay in Touch  */}
        <StayInTouch />
      </Box>
    </>
  );
};

export default ProfilePage;
