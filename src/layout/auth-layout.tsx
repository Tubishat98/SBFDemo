import { Outlet } from "react-router-dom";
import { Box } from "@chakra-ui/react";

export default function AuthLayout() {
  document.body.style.background = "#FFFFFF";

  return (
    <Box w={"100%"} background={"white"}>
      <Outlet />
    </Box>
  );
}
