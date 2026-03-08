import { Outlet } from "react-router-dom";
import { Box } from "@chakra-ui/react";

export default function AuthLayout() {
  return (
    <Box w={"100%"} background={"white"}>
      <Outlet />
    </Box>
  );
}
