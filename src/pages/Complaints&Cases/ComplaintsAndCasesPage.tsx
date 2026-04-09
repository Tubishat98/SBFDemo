import HeaderNavBar from "../../components/HeaderNavBar";
import { useNavigate } from "react-router-dom";
import { Box, SkeletonText } from "@chakra-ui/react";
import ServiceDetails from "./ComplaintsComponents/ServiceDetails";
import ListOfCases from "./ComplaintsComponents/ListOfCases";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";
import { useMemo } from "react";
import { useUserCases } from "../../services/backend-requests";
import LoadingScreen from "../../components/LoadingScreen";

const ComplaintsAndCasesPage = () => {
  document.body.style.background = "#F5F5F5";
  
  const navigate = useNavigate();
  const { data: user, language, isRTL, isLoading: userIsLoading } = useUser();
  const t = language ? translations[language] : null;
  
  const { data: cases, isLoading: casesIsLoading } = useUserCases(user?.id);
  const userCases = useMemo(() => {
    return cases?.map((c, i) => ({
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

  const isLoading = userIsLoading || casesIsLoading;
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

        {isLoading ? (
          <div style={{paddingTop: "60px"}}><LoadingScreen /></div>
        ) : (
          userCases?.length ? (
            <ListOfCases cases={userCases} />
          ) : (
            <Box p={"16px"} mb={"10px"} textAlign={"center"}>
              {t?.complaintsAndCases?.noOpenCases ?? <SkeletonText noOfLines={3} />}
            </Box>
          )
        )}
      </Box>
    </>
  );
};

export default ComplaintsAndCasesPage;
