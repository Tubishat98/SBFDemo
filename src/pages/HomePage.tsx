import HeaderCard from "../components/HeaderCard";
import CardsSlider from "../components/CardsSlider";

const HomePage = () => {
  const staticDate = {
    userName: "FName",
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
  };

  return (
    <>
      {/* header card */}
      <HeaderCard
        title={"Welcome, "}
        username={staticDate.userName}
        desc="It’s a great day for jogging in the Boulevard!"
      />

      {/* Recomemded for you */}
      <CardsSlider
        title={"Recommended for You"}
        data={staticDate.recomendedData}
      />

      {/* Discover the distination */}

      {/* Explore Routes */}

      {/* Services Quick Access */}
    </>
  );
};
export default HomePage;
