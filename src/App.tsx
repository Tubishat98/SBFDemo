import "./App.css";
import Routes from "./routes/app-routes";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "./styles/theme";
function App() {
  return (
    <ChakraProvider value={system}>
      <Routes />
    </ChakraProvider>
  );
}

export default App;
