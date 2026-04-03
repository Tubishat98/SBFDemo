import { Box, SkeletonText } from "@chakra-ui/react";
import HeaderNavBar from "../../components/HeaderNavBar";
import CardsSlider from "../../components/CardsSlider";
import qrcode from "../../assets/images/qrcode.svg";
import redbull from "../../assets/images/redbull.png";
import UserStatusCard from "./ProfileComponents/UserStatusCard";
import HealthCards from "../../components/HealthCards";
import StayInTouch from "../../components/StayInTouch";
import { translations } from "../../locales";
import { useUserData } from "../../services/backend-requests";

const ProfilePage = () => {
  const { data: user } = useUserData("12345");
  const language = user?.language;
  const isRTL = language === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  const t = language ? translations[language] : null;

  const tickets = t ? [
    {
      title: t.profilePage.tickets[0].title,
      subtitle: t.profilePage.tickets[0].subtitle,
      date: t.profilePage.tickets[0].date,
      location: t.profilePage.tickets[0].location,
      imageUrl: redbull,
      qrUrl: qrcode,
    },
    {
      title: t.profilePage.tickets[1].title,
      subtitle: t.profilePage.tickets[1].subtitle,
      date: t.profilePage.tickets[1].date,
      location: t.profilePage.tickets[1].location,
      imageUrl: redbull,
      qrUrl: qrcode,
    },
    {
      title: t.profilePage.tickets[2].title,
      subtitle: t.profilePage.tickets[2].subtitle,
      date: t.profilePage.tickets[2].date,
      location: t.profilePage.tickets[2].location,
      imageUrl: redbull,
      qrUrl: qrcode,
    },
  ] : undefined;

  const stats = t ? [
    {
      title: t.profilePage.stats.steps.title,
      value: 3278,
      unit: t.profilePage.stats.steps.unit,
      bg: "#14B3C7",
      chartType: "steps" as const,
      bars: [38, 54, 32, 46, 58, 42, 50],
    },
    {
      title: t.profilePage.stats.heartRate.title,
      value: 99,
      unit: t.profilePage.stats.heartRate.unit,
      bg: "#F26D4F",
      chartType: "heart" as const,
      bars: [40, 62, 36, 24],
    },
  ] : undefined;

  const activityItems = t ? [
    {
      label: t.profilePage.activityItems.move.label,
      value: 450,
      unit: t.profilePage.activityItems.move.unit,
      color: "#F36C52",
    },
    {
      label: t.profilePage.activityItems.exercise.label,
      value: 11,
      unit: t.profilePage.activityItems.exercise.unit,
      color: "#51AA4F",
    },
    {
      label: t.profilePage.activityItems.stand.label,
      value: 5,
      unit: t.profilePage.activityItems?.stand?.unit,
      color: "#00B6C9",
    },
  ] : undefined;

  return (
    <Box dir={dir}>
      <HeaderNavBar
        title={user ? `${user.firstName} ${user.lastName ?? ""}`.trim() : undefined}
        action="menu"
        mb="29px"
        dir={dir}
      />

      <Box w="100%" px="20px" mb="32px">
        <UserStatusCard user={user} />
      </Box>

      <Box w="100%" px={{ base: "20px", md: "100px" }}>
        {!t?.profilePage?.yourTickets && <SkeletonText noOfLines={1} width="200px" height="30px" mb="1em" />}
        <SkeletonText noOfLines={1} loading={!t?.profilePage?.yourTickets} width={t ? undefined : "309px"} height={t ? undefined : "396px"} >
          <CardsSlider
            title={t?.profilePage?.yourTickets}
            type="ticket"
            data={tickets}
            titleFontSize="20px"
            dir={dir}
          />
        </SkeletonText>
      </Box>

      <Box px="20px" py={2}>
        <HealthCards title={t?.profilePage?.yourHealthData} stats={stats} activityItems={activityItems} dir={dir} />
        <StayInTouch />
      </Box>
    </Box>
  );
};

export default ProfilePage;
