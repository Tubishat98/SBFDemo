import {
  Box,
  Drawer,
  Image,
  Text,
  VStack,
  HStack,
  Portal,
  Flex,
  RatingGroup,
} from "@chakra-ui/react";
import { useRef } from "react";
import { SbfButton } from "./SbfButton";
import { MdOutlineDirections } from "react-icons/md";
import type { PoIType } from "../model/map/Areas";

type PoIDrawerTranslations = {
  overview: string;
  noOverviewAvailable: string;
  hours: string;
  phone: string;
  getDirections: string;
  pointOfInterestAlt: string;
  unavailable: string;
};

type PoIDrawerProps = {
  open: boolean;
  onClose: () => void;
  dir?: "ltr" | "rtl";
  translations: PoIDrawerTranslations;
  poi?: PoIType | null;
};

export default function PoIDrawer({
  open,
  onClose,
  poi,
  dir = "ltr",
  translations,
}: PoIDrawerProps) {
  const startY = useRef<number | null>(null);
  const isRTL = dir === "rtl";

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    startY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (startY.current === null) return;

    const endY = e.changedTouches[0].clientY;
    const diff = endY - startY.current;

    if (diff > 70) {
      onClose();
    }

    startY.current = null;
  };

  return (
    <Drawer.Root
      open={open}
      onOpenChange={(details) => {
        if (!details.open) onClose();
      }}
      placement="bottom"
    >
      <Portal>
        <Drawer.Backdrop bg="blackAlpha.500" />
        <Drawer.Positioner>
          <Drawer.Content
            borderTopLeftRadius="24px"
            borderTopRightRadius="24px"
            h="fit-content"
            overflow="hidden"
            pb="env(safe-area-inset-bottom)"
            dir={dir}
          >
            <Box
              pt={3}
              pb={2}
              display="flex"
              justifyContent="center"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <Box w="56px" h="6px" borderRadius="999px" bg="gray.400" />
            </Box>

            <Drawer.Body px={5} pb={8} overflowY="auto">
              <VStack align="stretch" gap={5}>
                <Box>
                  <Text
                    fontSize="2xl"
                    fontWeight="700"
                    textAlign={isRTL ? "right" : "left"}
                  >
                    {poi?.displayName}
                  </Text>

                  <HStack
                    gap={2}
                    mt={2}
                    color="gray.600"
                    flexWrap="wrap"
                    justify={isRTL ? "flex-end" : "flex-start"}
                  >
                    <Text>{poi?.stars}</Text>

                    <RatingGroup.Root
                      readOnly
                      count={5}
                      defaultValue={poi?.stars}
                      size="sm"
                      colorPalette="yellow"
                    >
                      <RatingGroup.HiddenInput />
                      <RatingGroup.Control />
                    </RatingGroup.Root>

                    <Text>({poi?.ratingCount})</Text>
                    <Text>•</Text>
                    <Text>{poi?.price ?? translations.unavailable}</Text>
                    <Text>•</Text>
                    <Text>{poi?.type ?? translations.unavailable}</Text>
                  </HStack>
                </Box>

                {poi?.displayImage && (
                  <Image
                    src={poi.displayImage}
                    alt={poi.displayName ?? translations.pointOfInterestAlt}
                    borderRadius="16px"
                    w="100%"
                    h="220px"
                    objectFit="cover"
                  />
                )}

                <Flex flexDir="column" gap={3}>
                  <Text
                    fontSize="lg"
                    fontWeight="600"
                    mb={2}
                    textAlign={isRTL ? "right" : "left"}
                  >
                    {translations.overview}
                  </Text>

                  <Text
                    color="gray.700"
                    lineHeight="1.7"
                    textAlign={isRTL ? "right" : "left"}
                  >
                    {poi?.overview ?? translations.noOverviewAvailable}
                  </Text>

                  <HStack
                    justify={isRTL ? "flex-end" : "flex-start"}
                    flexDirection={isRTL ? "row-reverse" : "row"}
                  >
                    <Text color="black" fontWeight="700">
                      {translations.hours}
                    </Text>
                    <Text color="gray.700" lineHeight="1.7">
                      {poi?.hours ?? translations.unavailable}
                    </Text>
                  </HStack>

                  <HStack
                    justify={isRTL ? "flex-end" : "flex-start"}
                    flexDirection={isRTL ? "row-reverse" : "row"}
                  >
                    {!!poi?.phone && (
                      <Text color="black" fontWeight="700">
                        {translations.phone}
                      </Text>
                    )}

                    <Text
                      color="#1B87BC"
                      lineHeight="1.7"
                      _hover={{
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                    >
                      {poi?.phone ?? ""}
                    </Text>
                  </HStack>
                </Flex>

                <a href={`https://www.google.com/maps/dir/?api=1&destination=${poi?.mapsTarget}`} target="_self" >
                  <SbfButton variant="primary" leftIcon={<MdOutlineDirections />} width="100%">
                    {translations.getDirections}
                  </SbfButton>
                </a>
              </VStack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
