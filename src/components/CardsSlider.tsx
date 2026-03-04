import Slider from "react-slick";

import { Box, Stack, Text } from "@chakra-ui/react";

import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import ContentCard from "./ContentCard";

const CardsSlider = (props: any) => {
  const { title = "recomded", data = [] } = props;
  console.log("data", data);

  const settings = {
    // dots: false,
    // arrows: false,
    infinite: false,
    centerMode: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    className: "center",
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <Box
      borderRadius="md"
      ps={{ base: "20px", md: "100px" }}
      maxW={"100%"}
      overflowX={"hidden"}
    >
      <Stack
        alignItems={{ base: "flex-start", lg: "center" }}
        direction={{ base: "column", lg: "row" }}
        justifyContent={"space-between"}
        mb={"24px"}
        pe={{ base: "20px", md: "100px" }}
        wrap={{ base: "wrap", lg: "nowrap" }}
      >
        <Text fontSize={"17px"} fontWeight={"590"}>
          {title}
        </Text>
      </Stack>

      <div className={"product-slider-container"}>
        <Slider {...settings}>
          {data.map((item: any) => (
            <Box
              key={item.id}
              p={2}
              w={"100%"}
              //  h= {{ base: '350px', lg: '448px' , md:'350px' }}
            >
              <ContentCard data={item} />
            </Box>
          ))}
        </Slider>
      </div>
    </Box>
  );
};
export default CardsSlider;
