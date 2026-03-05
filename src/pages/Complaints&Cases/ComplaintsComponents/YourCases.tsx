import { Box, Text } from "@chakra-ui/react";
const YourCases = (props:any) => {
    const {cases} = props;
    console.log("cases", cases);
  return (
    <Box my={'32px'}>
      <Text fontSize={"17px"} fontWeight={"590"}>
        Your cases
      </Text>

      
    </Box>
  );
};
export default YourCases;
