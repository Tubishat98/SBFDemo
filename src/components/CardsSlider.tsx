import Slider from "react-slick";
import { Box, Stack, Text } from "@chakra-ui/react";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import ContentCard from "./ContentCard";
import TicketCard from "./TicketCard";

type CardsSliderProps = {
  title?: string;
  data?: any[];
  type?: "content" | "ticket";
  titleFontSize?: string;
  dir?: "ltr" | "rtl";
};

const CardsSlider = ({
  title = "recommended",
  data = [],
  type = "content",
  titleFontSize = "17px",
  dir = "ltr",
}: CardsSliderProps) => {
  const isRTL = dir === "rtl";

  const settings = {
    infinite: false,
    centerMode: false,
    speed: 500,
    slidesToShow: 1.2,
    slidesToScroll: 1,
    rtl: isRTL,
    responsive: [
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1,
          rtl: isRTL,
        },
      },
      {
        breakpoint: 390,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1,
          rtl: isRTL,
        },
      },
    ],
  };

  return (
    <Box maxW="100%" overflowX="hidden" mb="23px" dir={dir}>
      <Stack mb="24px">
        <Text
          fontSize={titleFontSize}
          fontWeight="590"
          textAlign={isRTL ? "right" : "left"}
        >
          {title}
        </Text>
      </Stack>

      <Box className="product-slider-container" dir={dir}>
        <Slider {...settings}>
          {data.map((item: any, index: number) => (
            <Box key={index} p={2} w="100%">
              {type === "ticket" ? (
                <TicketCard {...item} dir={dir} />
              ) : (
                <ContentCard data={item} dir={dir} />
              )}
            </Box>
          ))}
        </Slider>
      </Box>
    </Box>
  );
};

export default CardsSlider;
