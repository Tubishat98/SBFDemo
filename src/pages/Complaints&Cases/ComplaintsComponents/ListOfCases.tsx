import { Text, Box, Badge } from "@chakra-ui/react";
import { LuEllipsisVertical } from "react-icons/lu";

const ListOfCases = ({ cases }: { cases: any[] }) => {
  const tagStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "#EEE";
      case "processing":
        return "#D7C152";
      case "resolved":
        return "#00B6C9";
      default:
        return "#E0E0E0";
    }
  };

  return (
    <>
      <Text fontSize={"17px"} fontWeight={"590"} mb={"12px"}>
        Your Cases
      </Text>
      {cases.map((caseItem) => (
        <Box
          key={caseItem.id}
          background={"white"}
          borderRadius={"20px"}
          p={"16px"}
          mb={"10px"}
          boxShadow={"0px 7px 15px -6px #0000001F"}
          border={"1px solid #E0e0e0 "}
        >
          {/* Tag + menu */}
          <Box display={"flex"} justifyContent={"space-between"}>
            <Badge
              background={tagStatusColor(caseItem.status)}
              px="1"
              py="0"
              fontSize={"10px"}
              color={"#fff"}
            >
              {caseItem.status}
            </Badge>
            <LuEllipsisVertical />
          </Box>

          {/* Title/date/desc */}

          <Box mt={"12px"}>
            <Text fontSize={"18px"}>{caseItem.title}</Text>
            <Text fontSize={"12px"} color={"#5D5D5D"} my={"12px"}>
              {" "}
              Case opened on {caseItem.createdDate}
            </Text>
            <Text fontSize={"12px"}>{caseItem.description}</Text>
          </Box>
        </Box>
      ))}
    </>
  );
};

export default ListOfCases;
