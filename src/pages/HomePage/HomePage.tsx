import HeaderCard from "../../components/HeaderCard";
import CardsSlider from "../../components/CardsSlider";
import HCardList from "../../components/HCardList";
import { Box } from "@chakra-ui/react";
import ExploreRoutes from "./HomePageComponents/ExploreRoutes";
import ServicesQuickAccess from "./HomePageComponents/ServicesQuickAccess";
import EnableActivityTracking from "./HomePageComponents/EnableActivityTracking";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

const HomePage = () => {
  const { user, language } = useUser();
  const t = translations[language];

  const staticDate = {
    recomendedData: [
      {
        id: 1,
        title: t.home.recommendedData[0].title,
        desc: t.home.recommendedData[0].desc,
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/3bb53bac-0d1b-422f-a649-b6ddb0be949b.jpg",
      },
      {
        id: 2,
        title: t.home.recommendedData[1].title,
        desc: t.home.recommendedData[1].desc,
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/3bb53bac-0d1b-422f-a649-b6ddb0be949b.jpg",
      },
    ],
    destinationsData: [
      {
        id: 1,
        title: t.home.destinationsData[0].title,
        desc: t.home.destinationsData[0].desc,
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
      {
        id: 2,
        title: t.home.destinationsData[1].title,
        desc: t.home.destinationsData[1].desc,
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
      {
        id: 3,
        title: t.home.destinationsData[2].title,
        desc: t.home.destinationsData[2].desc,
        imgSrc:
          "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
    ],
  };

  return (
    <>
      <HeaderCard
        title={t.home.welcome}
        username={user?.firstName || t.home.fallbackUser}
        desc={t.home.headerDesc}
      />

      <Box w={"100%"} ps={{ base: "20px", md: "100px" }}>
        <CardsSlider
          title={t.home.recommendedForYou}
          data={staticDate.recomendedData}
        />
      </Box>

      <Box w={"100%"} px={{ base: "20px", md: "100px" }} pb={"42px"}>
        <HCardList
          title={t.home.discoverDestinations}
          data={staticDate.destinationsData}
        />

        <ExploreRoutes />

        <EnableActivityTracking />
        <Box pt="32px" />

        <ServicesQuickAccess />
      </Box>

      <Box pt="100px" />
    </>
  );
};

export default HomePage;
