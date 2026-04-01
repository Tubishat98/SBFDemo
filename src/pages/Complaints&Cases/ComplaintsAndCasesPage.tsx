import HeaderNavBar from "../../components/HeaderNavBar";
import { useNavigate } from "react-router-dom";
import { Box, SkeletonText } from "@chakra-ui/react";
import ServiceDetails from "./ComplaintsComponents/ServiceDetails";
import ListOfCases from "./ComplaintsComponents/ListOfCases";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

const ComplaintsAndCasesPage = () => {
  const navigate = useNavigate();
  const { language, isRTL } = useUser();
  const t = language ? translations[language] : null;

  const userCases = [
    {
      id: 1,
      title: "Refund Requested",
      description: "Description of case 1",
      status: "Processing",
      createdDate: "2024-06-01",
    },
    {
      id: 2,
      title: "Facilities Not Clean",
      description: "Description of case 2",
      status: "Resolved",
      createdDate: "2024-06-01",
    },
  ];

  const onAddNewCase = () => {
    navigate("/new-case-request");
  };

  const onBack = () => {
    navigate("/home");
  };

  return (
    <>
      <HeaderNavBar
        onBack={onBack}
        title={t?.complaintsAndCases?.title}
        action="add"
        onAdd={() => onAddNewCase()}
        dir={isRTL ? "rtl" : "ltr"}
      />

      <Box w={"100%"} px={{ base: "20px", md: "100px" }} pb={"42px"}>
        <ServiceDetails />

        {userCases && userCases.length > 0 ? (
          <ListOfCases cases={userCases} />
        ) : (
          <Box p={"16px"} mb={"10px"} textAlign={"center"}>
            {t?.complaintsAndCases?.noOpenCases ?? <SkeletonText noOfLines={3} />}
          </Box>
        )}
      </Box>
    </>
  );
};

export default ComplaintsAndCasesPage;
