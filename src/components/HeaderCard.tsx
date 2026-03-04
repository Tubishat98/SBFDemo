import { Text, Image } from "@chakra-ui/react";
import { Card } from "@chakra-ui/react";
import carImage from "../assets/images/cardImg.svg";

const HeaderCard = (props: any) => {
  const { title, desc, username = "" } = props;

  return (
    <Card.Root
      p={0}
      backgroundColor={"white"}
      borderRadius={"0 0 24px 24px"}
      border={"none"}
      mb={"32px"}
    >
      <Card.Header p={0}>
        <Image
          src={carImage}
          alt="Car Image"
          maxW={{ base: "100%", md: "300px" }}
        />
      </Card.Header>
      <Card.Body>
        <Text fontSize={"14px"}>
          {title}
          {username && (
            <Text as={"span"} fontSize={"14px"} fontWeight={"bold"}>
              {username}
            </Text>
          )}
        </Text>
        <Text fontSize={"12px"}>{desc}</Text>
      </Card.Body>
    </Card.Root>
  );
};
export default HeaderCard;
