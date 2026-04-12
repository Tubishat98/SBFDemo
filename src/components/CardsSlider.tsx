import { useEffect, useMemo, useRef, useState } from "react";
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
  const sliderRef = useRef<any>(null);
  const [ready, setReady] = useState(false);

  const displayData = useMemo(() => {
    return isRTL ? [...data].reverse() : data;
  }, [data, isRTL]);

  useEffect(() => {
    setReady(false);

    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        setReady(true);

        setTimeout(() => {
          try {
            sliderRef.current?.innerSlider?.onWindowResized?.();
            sliderRef.current?.innerSlider?.resizeWindow?.();
            sliderRef.current?.slickGoTo?.(0, true);
          } catch {}
        }, 0);
      });

      return () => cancelAnimationFrame(raf2);
    });

    return () => cancelAnimationFrame(raf1);
  }, [dir, data.length]);

  const settings = {
    infinite: false,
    centerMode: false,
    speed: 500,
    slidesToShow: 1.2,
    slidesToScroll: 1,
    rtl: false,
    initialSlide: 0,
    arrows: false,
    responsive: [
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1,
          rtl: false,
          initialSlide: 0,
        },
      },
      {
        breakpoint: 390,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1,
          rtl: false,
          initialSlide: 0,
        },
      },
    ],
  };

  if (!ready) {
    return (
      <Box maxW="100%" overflow="hidden" mb="23px">
        <Stack mb="24px">
          <Text
            fontSize={titleFontSize}
            fontWeight="590"
            textAlign={isRTL ? "right" : "left"}
          >
            {title}
          </Text>
        </Stack>
      </Box>
    );
  }

  return (
    <Box maxW="100%" overflow="hidden" mb="23px">
      <Stack px={{ base: "20px", md: "100px" }}>
        <Text
          fontSize={titleFontSize}
          fontWeight="590"
          textAlign={isRTL ? "right" : "left"}
        >
          {title}
        </Text>
      </Stack>

      <Box
        className="product-slider-container"
        css={{
          ".slick-list": { overflow: "hidden" },
          ".slick-track": { display: "flex", marginLeft: 0, marginRight: 0 },
          ".slick-slide > div": { height: "100%" },
        }}
      >
        {displayData.length ? (
          <Slider className="card-slider-wrapper" ref={sliderRef} {...settings}>
            {displayData.map((item: any, index: number) => (
              <Box className="slider-card" key={index} p="5" w="100%">
                {type === "ticket" ? (
                  <TicketCard {...item} dir={dir} />
                ) : (
                  <ContentCard data={item} dir={dir} />
                )}
              </Box>
            ))}
          </Slider>
        ) : (
          <Text textAlign="center" pt="30px">No results to show</Text>
        )}
      </Box>
    </Box>
  );
};

export default CardsSlider;
