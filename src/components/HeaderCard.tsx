import { Text, Image, Card } from "@chakra-ui/react";
import carImage from "../assets/images/cardImg.svg";

type HeaderCardProps = {
  title: string;
  desc: string;
  username?: string;
  dir?: "ltr" | "rtl";
};

const HeaderCard = ({
  title,
  desc,
  username = "",
  dir = "ltr",
}: HeaderCardProps) => {
  const isRTL = dir === "rtl";

  return (
    <Card.Root
      p={0}
      backgroundColor="white"
      borderRadius="0 0 24px 24px"
      border="none"
      mb="32px"
      dir={dir}
    >
      <Card.Header p={0}>
        <Image
          src={carImage}
          alt="Card Image"
          maxW={{ base: "100%", md: "300px" }}
        />
      </Card.Header>

      <Card.Body>
        <Text fontSize="14px" textAlign={isRTL ? "right" : "left"}>
          {title}
          {username && (
            <Text as="span" fontSize="14px" fontWeight="bold">
              {username}
            </Text>
          )}
        </Text>

        <Text fontSize="12px" textAlign={isRTL ? "right" : "left"}>
          {desc}
        </Text>
      </Card.Body>
    </Card.Root>
  );
};

export default HeaderCard;
