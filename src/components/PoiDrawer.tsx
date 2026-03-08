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

type PoIDrawerProps = {
  open: boolean;
  onClose: () => void;
  poi?: {
    displayName?: string;
    displayImage?: string;
    stars: number;
    price?: string;
    type?: string;
    overview?: string;
    hours?: string;
    phone?: string;
    ratingCount?: string;
  } | null;
};

export default function PoIDrawer({ open, onClose, poi }: PoIDrawerProps) {
  const startY = useRef<number | null>(null);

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
                  <Text fontSize="2xl" fontWeight="700">
                    {poi?.displayName}
                  </Text>

                  <HStack gap={2} mt={2} color="gray.600" flexWrap="wrap">
                    <Text>{poi?.stars}</Text>
                    <RatingGroup.Root
                      readOnly
                      count={5}
                      defaultValue={poi?.stars}
                      size="sm"
                      colorPalette={"yellow"}
                    >
                      <RatingGroup.HiddenInput />
                      <RatingGroup.Control />
                    </RatingGroup.Root>
                    <Text>({poi?.ratingCount})</Text>
                    <Text>•</Text>
                    <Text>{poi?.price ?? "-"}</Text>
                    <Text>•</Text>
                    <Text>{poi?.type ?? "-"}</Text>
                  </HStack>
                </Box>

                {poi?.displayImage && (
                  <Image
                    src={poi.displayImage}
                    alt={poi.displayName ?? "Point of interest"}
                    borderRadius="16px"
                    w="100%"
                    h="220px"
                    objectFit="cover"
                  />
                )}

                <Flex flexDir={"column"} gap={3}>
                  <Text fontSize="lg" fontWeight="600" mb={2}>
                    Overview
                  </Text>
                  <Text color="gray.700" lineHeight="1.7">
                    {poi?.overview ?? "No overview available."}
                  </Text>

                  <HStack>
                    <Text color={"black"} fontWeight={"700"}>
                      Hours{" "}
                    </Text>
                    <Text color="gray.700" lineHeight="1.7">
                      {poi?.hours}
                    </Text>
                  </HStack>
                  <HStack>
                    <Text color={"black"} fontWeight={"700"}>
                      {poi?.phone !== "" ? "Phone " : ""}
                    </Text>
                    <Text
                      color="#1B87BC"
                      lineHeight="1.7"
                      _hover={{
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                    >
                      {poi?.phone ?? poi?.phone}
                    </Text>
                  </HStack>
                </Flex>

                <SbfButton
                  variant={"primary"}
                  leftIcon={<MdOutlineDirections />}
                >
                  Get Directions
                </SbfButton>
              </VStack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
