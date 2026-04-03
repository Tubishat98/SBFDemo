import { createContext, useContext } from "react";
import type { Language } from "../locales";
import { useUserData } from "../services/backend-requests";

type UserContextType = ReturnType<typeof useUserData> & {
  language: Language;
  isRTL: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const userData = useUserData("12345");
  const language = userData.data?.language || "en";
  const isRTL = language === "ar";

  return (
    <UserContext.Provider value={{ ...userData, language, isRTL }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }
  return context;
}
