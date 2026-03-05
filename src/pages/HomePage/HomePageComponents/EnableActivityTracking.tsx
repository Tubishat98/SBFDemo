import { Box, Stack } from "@chakra-ui/react";
import { SbfButton } from "../../../components/SbfButton";
import rightImg from "../../../assets/images/rightArt.svg";
const EnableActivityTracking = () => {
  return (
    <Box
      w={"100%"}
      backgroundColor={"white"}
      border={"1px solid #E0E0E0"}
      borderRadius={"20px"}
      p={"15px 0 15px 16px"}
    >
      <Stack
        direction={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Box>
          <Box fontSize={"20px"} fontWeight={"590"}>
            Enable Activity Tracking
          </Box>
          <Box fontSize={"14px"} fontWeight={"400"} my={"16px"}>
            Keep track of your activity in the sports boulevard
          </Box>
          <SbfButton p={"2px 13px"} borderRadius={"12px"} boxShadow={'none'}>
            Learn more
          </SbfButton>
        </Box>
        <img src={rightImg} alt="Activity Tracking" />
      </Stack>
    </Box>
  );
};

export default EnableActivityTracking;
