import { Stack, Box, Image, Text, HStack, Separator, SkeletonText } from "@chakra-ui/react";
import icon1 from "../../../assets/images/hudrationChampion1.svg";
import icon2 from "../../../assets/images/hudrationChampion2.svg";
import icon3 from "../../../assets/images/hudrationChampion3.svg";
import profile from "../../../assets/images/user.png";
import { useUser } from "../../../context/UserContext";
import { translations } from "../../../locales";
import { MdOutlineEdit } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const UserStatusCard = () => {
  const nav = useNavigate();
  const { language, isRTL, data: user, isLoading: userIsLoading } = useUser();
  const t = translations[language];

  function onEditProfile() {
    nav("/profile/edit-interests");
  }

  return (
    <Box
      background={"white"}
      p={"16px"}
      borderRadius={"20px"}
      border={"1px solid #E0E0E0"}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Stack direction={"row"} gap={"27px"}>
        <Image
          src={user?.profileImage ?? profile}
          alt="verified"
          borderRadius="full"
          boxSize="94px"
          fit="cover"
          border="3px solid #FBBC05"
        />
        <Stack p={"9px"}>
          <Text fontWeight={"590"} fontSize={"12px"}>
            {t.profile.hydrationChampion}
          </Text>
          <HStack>
            <Image src={icon1} />
            <Image src={icon2} />
            <Image src={icon3} />
          </HStack>
        </Stack>

        <MdOutlineEdit color="#999999" size="20px" onClick={onEditProfile} />
      </Stack>

      <Box background={"#F6F6F6"} borderRadius={"12px"} p={"10px"}>
        <Stack direction={"row"} justifyContent={"space-between"} gap={"6px"}>
          <Text fontSize={"10px"} color={"#535353"}>
            {t.profile.profileCompletion}
          </Text>
          <Text fontSize={"10px"} color={"#535353"}>
            {user?.profileCompletion}
          </Text>
        </Stack>

        <Box
          width={"100%"}
          background={"#D9D9D9"}
          h={"5px"}
          my={"6px"}
          borderRadius={"99px"}
        >
          <Box
            width={user?.profileCompletion}
            background={"#00B6C9"}
            h={"5px"}
            borderRadius={"99px"}
          />
        </Box>

        <Text fontSize={"10px"} color={"#161616"}>
          {t.profile.nextStep} {user?.nextStep}
        </Text>
      </Box>

      <Separator my={"16px"} />

      <SkeletonText noOfLines={3} loading={userIsLoading}>
        <Stack
          direction={"row"}
          gap={"8px"}
          wrap={"wrap"}
          justifyContent={"center"}
          mx={"32px"}
        >
          {user?.intrests?.length ? (
            user.intrests.map((interest, index) => (
              <Box
                key={index}
                background={"#E1E4EA"}
                borderRadius={"8px"}
                px={"6px"}
                py={"4px"}
              >
                <Text fontSize={"10px"}>{interest.Name}</Text>
              </Box>
            ))
          ) : (
            <Text fontSize={"10px"}>No interests selected</Text>
          )}
        </Stack>
      </SkeletonText>
    </Box>
  );
};

export default UserStatusCard;
