import HeaderCard from "../../components/HeaderCard";
import CardsSlider from "../../components/CardsSlider";
import HCardList from "../../components/HCardList";
import { Box, SkeletonText } from "@chakra-ui/react";
import ExploreRoutes from "./HomePageComponents/ExploreRoutes";
import ServicesQuickAccess from "./HomePageComponents/ServicesQuickAccess";
import EnableActivityTracking from "./HomePageComponents/EnableActivityTracking";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";
import { useEvents } from "../../services/backend-requests";
import { useMemo } from "react";

const HomePage = () => {
  const { data: user, language, dir } = useUser();
  const t = translations[language];

  const { data: events } = useEvents();
  const recommended = useMemo(() => {
    if (!events) return events;
    return events.slice(0,3).map(e => ({
        id: e.EventId,
        title: e.Name,
        desc: e.Description,
        imgSrc: e.EventImageUrl,
    }));
  }, [events])

  const staticData = {
    destinationsData: [
      {
        id: 1,
        title: t.home.destinationsData[0].title,
        desc: t.home.destinationsData[0].desc,
        imgSrc: "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
      {
        id: 2,
        title: t.home.destinationsData[1].title,
        desc: t.home.destinationsData[1].desc,
        imgSrc: "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
      {
        id: 3,
        title: t.home.destinationsData[2].title,
        desc: t.home.destinationsData[2].desc,
        imgSrc: "https://book.txsaudi.com//Images2/eXchange/e9c687b0-a097-4dc1-84ea-6021e4ea2033.jpg",
      },
    ],
  };

  const recommendedLoading = !t?.home?.recommendedForYou || !recommended;
  return (
    <Box dir={dir}>
      <HeaderCard
        title={t.home.welcome}
        username={user?.firstName || t.home.fallbackUser}
        desc={t.home.headerDesc}
        dir={dir}
      />

      <Box w="100%">
        {recommendedLoading && <SkeletonText noOfLines={1} width="200px" height="30px" mx="5" mb="1em" />}
        <SkeletonText
          noOfLines={1}
          loading={recommendedLoading}
          width={!recommendedLoading ? undefined : "309px"}
          height={!recommendedLoading ? undefined : "329px"}
          mx={!recommendedLoading ? undefined : "5"}
          marginBottom="20px"
        >
          <CardsSlider
            title={t.home.recommendedForYou}
            data={recommended}
            dir={dir}
          />
        </SkeletonText>
      </Box>

      <Box w="100%" px={{ base: "20px", md: "100px" }} pb="42px">
        <HCardList
          title={t.hCardList.title}
          data={staticData.destinationsData}
          exploreAllLabel={t.hCardList.exploreAllDestinations}
          cardFallbackTitle={t.hCardList.fallbackCardTitle}
          cardFallbackDescription={t.hCardList.fallbackCardDescription}
          dir={dir}
        />

        <ExploreRoutes />

        <EnableActivityTracking />
        <Box pt="32px" />

        <ServicesQuickAccess />
      </Box>

      <Box pt="100px" />
    </Box>
  );
};

export default HomePage;
