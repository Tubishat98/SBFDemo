import { Card, Image, Box, Badge, Text } from "@chakra-ui/react";
import { SbfButton } from "./SbfButton";
import { useNavigate } from "react-router-dom";

// interface content{
//     item:{
//         title?:string,
//         desc?:string,
//         image?:any
//     } | any
// }

const ContentCard = (props: any) => {
  const { data } = props;
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate(`/activities/${data.id}`);
  };
  return (
    <Card.Root
      size="lg"
      boxShadow={"0px 7px 15px -6px #0000001F"}
      borderRadius={"12px"}
      border={"none"}
    >
      <Card.Body p={0}>
        <Box
          height={"163px"}
          width="100%"
          position="relative"
          overflow="hidden"
          borderRadius={"16px 16px 0 0"}
        >
          <Image
            src={data.imgSrc}
            alt="Product image"
            objectFit="cover"
            height="100%"
            width="100%"
            borderRadius="16px 16px 0px 0px"
            loading="lazy"
            fetchPriority="high"
          />
          <Badge
            position="absolute"
            bottom="8px"
            left="8px"
            colorPalette="gray"
            px="1"
            py="0"
            borderRadius="md"
          >
            <Text fontSize={"12px"}>Running</Text>
          </Badge>
        </Box>

        <Box p={"12px"}>
          <Text fontSize={"16px"} fontWeight={"590"}>
            {data.title}
          </Text>
          <Text lineClamp={2} mt={"10px"} mb={"16px"}>
            {data.desc}
          </Text>

          <SbfButton size="sm" onClick={handleExplore}>
            Explore
          </SbfButton>
        </Box>
      </Card.Body>
    </Card.Root>
  );
};
export default ContentCard;
