import { Outlet } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import { useEffect } from "react";

export default function AuthLayout() {
  useEffect(() => {
    document.body.style.background = "#FFFFFF";
  }, [])

  return (
    <Box w={"100%"} background={"white"}>
      <Outlet />
    </Box>
  );
}
