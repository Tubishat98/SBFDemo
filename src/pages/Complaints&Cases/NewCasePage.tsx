import HeaderNavBar from "../../components/HeaderNavBar";
import { Text ,Box } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const NewCasePage = () => {
    const navigate = useNavigate();

    const onBack = () => {
        navigate("/complaints-and-cases");
    }

  return (
    <>
      <HeaderNavBar
        onBack={onBack}
        title="New Case"
        action="menu"
      />
    <Box w={"100%"} px={{ base: "20px", md: "100px" }} pb={"42px"}>

      <Text fontSize="12px" color="#161616">
        Please select a case type and describe your case in detail. Provide any
        documents, and photos that support your claim as attachments.
      </Text>

      </Box>
    </>
  );
};

export default NewCasePage;
