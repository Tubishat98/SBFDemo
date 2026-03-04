import { createSystem, defaultConfig } from "@chakra-ui/react";

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        
        brand: {
          500: { value: "#3182CE" },
        },
        primary: {
          50: { value: "#E6F2FF" },
          500: { value: "#78006E" },
          700: { value: "#004A99" },
        },
        buttonPrimary: { value: "#1B87BC" },
        buttonSecondary: { value: "transparent" },
      },
    },
  },
});
