import { Button, Flex, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const nav = useNavigate();

  return (
    <Flex
      minH="100vh"
      direction="column"
      align="center"
      justify="center"
      gap={4}
      p={6}
    >
      <Text fontSize="48px" fontWeight="700">
        404
      </Text>
      <Text fontSize="18px" color="gray.600" textAlign="center">
        Sorry, the page you’re looking for doesn’t exist.
      </Text>

      <Button colorScheme="teal" onClick={() => nav("/home")}>
        Go to Home
      </Button>
    </Flex>
  );
}
