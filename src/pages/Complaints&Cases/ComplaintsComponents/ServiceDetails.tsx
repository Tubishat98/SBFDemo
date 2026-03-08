import {  Box, Image,Stack ,Text} from "@chakra-ui/react";
import complain from "../../../assets/images/complain.svg";
import { LuClock3 } from "react-icons/lu";
const ServiceDetails = () => {
    return (
        <Box backgroundColor={'#E8E8E8'} borderRadius={'20px'} p={'16px'} mb={'23px'}>
            <Stack direction={"row"}>
                <Image src={complain} alt="Service Image" boxSize={"71px"} />
                <Stack ps={'20px'}>
                    <Text fontSize={"18px"} fontWeight={"590"}>
                    Service Details
                    </Text>
                    <Text fontSize={"12px"} fontWeight={"400"}>
                    Submit complaints and track cases easily through the app with real-time status updates and clear timelines.                    </Text>
                    <Stack direction={'row'} justifyItems={'center'} mt={'10px'}>
                        <LuClock3 color={'#717171'}/>
                        <Text fontSize={"12px"} color={'#717171'}>48 hrs typical response time</Text>
                    </Stack>
                </Stack>
            </Stack>
        </Box>
    );
}

export default ServiceDetails;