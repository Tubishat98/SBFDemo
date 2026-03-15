import "./App.css";
import Routes from "./routes/app-routes";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "./styles/theme";
import "react-international-phone/style.css";
import { UserProvider } from "./context/UserContext"

function App() {
  return (
    <ChakraProvider value={system}>
      <UserProvider>
       <Routes />
      </UserProvider>
    </ChakraProvider>
  );
}

export default App;
