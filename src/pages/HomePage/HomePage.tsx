import HeaderCard from "../../components/HeaderCard";
import CardsSlider from "../../components/CardsSlider";
import HCardList from "../../components/HCardList";
import { Box } from "@chakra-ui/react";
import ExploreRoutes from "./HomePageComponents/ExploreRoutes";
import ServicesQuickAccess from "./HomePageComponents/ServicesQuickAccess";
import EnableActivityTracking from "./HomePageComponents/EnableActivityTracking";
import { useUser } from "../../context/UserContext";
const HomePage = () => {
  const { user } = useUser();
  const staticDate = {
    recomendedData: [
      {
        id: 1,
        title: "Sunrise Jog & Energize",
        desc: "Join fellow fitness enthusiasts for a light-to-moderate pace run designed to energize your day. Whether you’re a seasoned runner or just starting out, this group run is perfect for all fitness levels. Meet at the designated starting point in the Boulevard and enjoy a refreshing morning jog while connecting with like-minded individuals.!",
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/3bb53bac-0d1b-422f-a649-b6ddb0be949b.jpg",
      },
      {
        id: 2,
        title: "Sunrise Jog & Energize",
        desc: "Join fellow fitness enthusiasts for a light-to-moderate pace run designed to energize your day. Whether you’re a seasoned runner or just starting out, this group run is perfect for all fitness levels. Meet at the designated starting point in the Boulevard and enjoy a refreshing morning jog while connecting with like-minded individuals.!",
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/3bb53bac-0d1b-422f-a649-b6ddb0be949b.jpg",
      },
    ],
    destinationsData: [
      {
        id: 1,
        title: "WADI HANIFAH",
        desc: "It covers a distance of 13.4 km from Al-Olab Dam (north) to Jeddah Road",
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
      {
        id: 2,
        title: "PROMENADE",
        desc: "It covers a distance of 13.4 km from Al-Olab Dam (north) to Jeddah Road",
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
      {
        id: 3,
        title: "AL-ANDALUS PARK",
        desc: "It covers a distance of 13.4 km from Al-Olab Dam (north) to Jeddah Road",
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
    ],
  };

  return (
    <>
      {/* header card */}
      <HeaderCard
        title={"Welcome, "}
        username={user?.firstName || "User"}
        desc="It’s a great day for jogging in the Boulevard!"
      />
      <Box w={"100%"} ps={{ base: "20px", md: "100px" }}>
        {/* Recomemded for you */}
        <CardsSlider
          title={"Recommended for You"}
          data={staticDate.recomendedData}
        />
      </Box>
      <Box w={"100%"} px={{ base: "20px", md: "100px" }} pb={"42px"}>
        {/* Discover the distination */}
        <HCardList
          title={"Discover the Destinations "}
          data={staticDate.destinationsData}
        />

        {/* Explore Routes */}
        <ExploreRoutes />

        {/* Enable Activity Tracking */}
        <EnableActivityTracking />
        <Box pt="32px" />

        {/* Services Quick Access */}
        <ServicesQuickAccess />
      </Box>
      <Box pt="100px" />
    </>
  );
};
export default HomePage;
