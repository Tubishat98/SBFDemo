import { Box } from "@chakra-ui/react";
import HeaderNavBar from "../../components/HeaderNavBar";
import CardsSlider from "../../components/CardsSlider";
import qrcode from "../../assets/images/qrcode.svg";
import redbull from "../../assets/images/redbull.png";
import UserStatusCard from "./ProfileComponents/UserStatusCard";
const ProfilePage = () => {
  const userInfo = {
    name: "John Doe",
    email: "",
    profilePic:'https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png',
    profileCompletion:'60%',
    nextStep:'Update contact details',
    interests:['Cycling','Running','Nutrition','Yoga & Stretching','Healthy Living','Tennis','Community Events','Group Activities']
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
      <HeaderNavBar title={userInfo.name} action="menu" mb={'29px'}/>


      <Box w={"100%"} px={'20px'} mb={'32px'}>
      <UserStatusCard user={userInfo}/>
      </Box>

      <Box w={"100%"} ps={{ base: "20px", md: "100px" }}>
        <CardsSlider title={"Your Tickets"} type={"ticket"} data={tickets} />
      </Box>

      
    </>
  );
};

export default ProfilePage;
