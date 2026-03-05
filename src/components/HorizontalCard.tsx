import { Box, Card, Image } from "@chakra-ui/react";

const HorizontalCard = (props: any) => {
  const {
    title = "WADI HANIFAH",
    description = "It covers a distance of 13.4 km from Al-Olab Dam (north) to Jedd",
    imgSrc = '',
    backgroundColor='#03C1F2'
  } = props;
  return (
    <Card.Root flexDirection="row" overflow="hidden" borderRadius={'12px'} p={0}
      backgroundColor={backgroundColor}
      boxShadow={"0px 7px 15px -6px #0000001F"} >
      <Image objectFit="cover" maxW="86px" src={imgSrc} alt="Caffe Latte" />
      <Box py={'11px'}>
        <Card.Body  p={'11px'}>
          <Card.Title mb="2" color={'white'}>{title}</Card.Title>
          <Card.Description color={'white'}>{description}</Card.Description>
        </Card.Body>
      </Box>
    </Card.Root>
  );
};

export default HorizontalCard;
