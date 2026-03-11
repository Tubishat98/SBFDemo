import { createContext, useContext, useMemo, useState } from "react";
import type { User } from "../model/User";
import type { Language } from "../locales";

type UserContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  isRTL: boolean;
};

const initUser: User = {
  id: "12345",
  firstName: "John",
  lastName: "Doe",
  email: "",
  profileImage:
    "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
  profileCompletion: "60%",
  nextStep: "Update contact details",
  language: "en",
  intrests: [
    "Cycling",
    "Running",
    "Nutrition",
    "Yoga & Stretching",
    "Healthy Living",
    "Tennis",
    "Community Events",
    "Group Activities",
  ],
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(initUser);
  const [language, setLanguageState] = useState<Language>(
    initUser.language || "en",
  );

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, language: lang };
    });
  };

  const isRTL = useMemo(() => language === "ar", [language]);

  return (
    <UserContext.Provider
      value={{ user, setUser, language, setLanguage, isRTL }}
    >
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
