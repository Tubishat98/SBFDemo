import "./App.css";
import Routes from "./routes/app-routes";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "./styles/theme";
import "react-international-phone/style.css";
import { UserProvider } from "./context/UserContext"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
  const queryClient = new QueryClient();

  return (
    <ChakraProvider value={system}>
      <QueryClientProvider client={queryClient}>
        <UserProvider>
          <Routes />
        </UserProvider>
      </QueryClientProvider>
    </ChakraProvider>
  );
}

export default App;
