import { SbfButton } from "./SbfButton";
import { Box, Text, Card, Image } from "@chakra-ui/react";
import stripstop from "../assets/images/stripstop.png";

const StayInTouch = () => {
  return (
    <Card.Root
      p={0}
      backgroundColor={"white"}
      borderRadius={"24px"}
      border={"none"}
      my={"32px"}
    >
      <Card.Header p={0}>
        <Image
          src={stripstop}
          alt="Car Image"
          maxW={{ base: "100%", md: "300px" }}
          borderRadius={"24px 24px 0 0"}
        />
      </Card.Header>
      <Card.Body px={"30px"}>
        <Box w={"100%"} textAlign={"center"}>
          <Text fontSize={"20px"} fontWeight={"590"}>
            Stay in Touch
          </Text>
          <Text
            fontSize={"16px"}
            color={"#161616"}
            fontWeight={"510"}
            my={"16px"}
          >
            Join our newsletter to be notified of new events and exciting
            updates{" "}
          </Text>
          <SbfButton w={"100%"}>Explore</SbfButton>
        </Box>
      </Card.Body>
    </Card.Root>
  );
};

export default StayInTouch;
