import { Box } from "@chakra-ui/react";
import HeaderNavBar from "../../components/HeaderNavBar";
import CardsSlider from "../../components/CardsSlider";
import qrcode from "../../assets/images/qrcode.svg";
import redbull from "../../assets/images/redbull.png";
const ProfilePage = () => {
  const userInfo = {
    name: "John Doe",
    email: "",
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
  return (
    <>
      <HeaderNavBar title={userInfo.name} action="menu" />
      <Box w={"100%"} ps={{ base: "20px", md: "100px" }}>
        <CardsSlider title={"Your Tickets"} type={"ticket"} data={tickets} />
      </Box>
    </>
  );
};

export default ProfilePage;
