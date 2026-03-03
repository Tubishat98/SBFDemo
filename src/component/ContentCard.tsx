import { Card, Image, Box, Badge, Text, Button } from "@chakra-ui/react";

// interface content{
//     item:{
//         title?:string,
//         desc?:string,
//         image?:any
//     } | any
// }

const ContentCard = (props: any) => {
  const { data } = props;
  console.log("item", data);
  return (
    <Card.Root
      size="lg"
      boxShadow={"0px 15px 30px 0px #00000014"}
      borderRadius={"12px"}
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
          <Button mt={2} size="sm" colorScheme="blue">
            Explore
          </Button>
        </Box>
      </Card.Body>
    </Card.Root>
  );
};
export default ContentCard;
