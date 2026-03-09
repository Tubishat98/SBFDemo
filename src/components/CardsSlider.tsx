import Slider from "react-slick";
import { Box, Stack, Text } from "@chakra-ui/react";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import ContentCard from "./ContentCard";
import TicketCard from "./TicketCard";

const CardsSlider = (props: any) => {
  const {
    title = "recomded",
    data = [],
    type = "content",
    titleFontSize = "17px",
  } = props;

  const settings = {
    infinite: false,
    centerMode: false,
    speed: 500,
    slidesToShow: 1.2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 390,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <Box maxW={"100%"} overflowX={"hidden"} mb={"23px"}>
      <Stack mb={"24px"}>
        <Text fontSize={titleFontSize} fontWeight={"590"}>
          {title}
        </Text>
      </Stack>

      <div className={"product-slider-container"}>
        <Slider {...settings}>
          {data.map((item: any, index: number) => (
            <Box key={index} p={2} w={"100%"}>
              {type === "ticket" ? (
                <TicketCard {...item} />
              ) : (
                <ContentCard data={item} />
              )}
            </Box>
          ))}
        </Slider>
      </div>
    </Box>
  );
};
export default CardsSlider;
