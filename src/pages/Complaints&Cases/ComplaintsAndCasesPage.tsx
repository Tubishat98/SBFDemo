import HeaderNavBar from "../../components/HeaderNavBar";
import { useNavigate } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import ServiceDetails from "./ComplaintsComponents/ServiceDetails";
import ListOfCases from "./ComplaintsComponents/ListOfCases";

const ComplaintsAndCasesPage = () => {
  const navigate = useNavigate();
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
      {/* Navigation bar */}
      <HeaderNavBar
        onBack={onBack}
        title="Complaints & Cases"
        action="add"
        onAdd={() => onAddNewCase()}
      />

      <Box w={"100%"} px={{ base: "20px", md: "100px" }} pb={"42px"}>
        {/* details card */}
        <ServiceDetails />

        {/* Your cases */}
        {userCases && userCases.length > 0 ? (
          <ListOfCases cases={userCases} />
        ) : (
          <Box
            p={"16px"}
            mb={"10px"}
            textAlign={"center"}
          >
            You have no open cases
          </Box>
        )}
      </Box>
    </>
  );
};

export default ComplaintsAndCasesPage;
