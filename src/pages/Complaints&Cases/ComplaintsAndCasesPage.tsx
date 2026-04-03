import HeaderNavBar from "../../components/HeaderNavBar";
import { useLoaderData, useNavigate } from "react-router-dom";
import { Box, SkeletonText } from "@chakra-ui/react";
import ServiceDetails from "./ComplaintsComponents/ServiceDetails";
import ListOfCases from "./ComplaintsComponents/ListOfCases";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";
import type { CaseType } from "../../model/Cases";
import { useMemo } from "react";

const ComplaintsAndCasesPage = () => {
  const navigate = useNavigate();
  const { language, isRTL } = useUser();
  const t = language ? translations[language] : null;
  
  const cases = useLoaderData<CaseType[]>();
  const userCases = useMemo(() => {
    return cases.map((c, i) => ({
      id: i,
      title: c.Title,
      description: c.Description,
      status: c.Status,
      createdDate: "2024-06-"+String(i+1).padStart(2, '0'),
    }));
  }, [cases]);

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
