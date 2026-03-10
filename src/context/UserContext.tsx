import { createContext, useContext, useState } from "react"
import type { User } from "../model/User";



type UserContextType = {
  user: User | null
  setUser: (user: User | null) => void
}

const initUser: User = {
  id: "12345",
  firstName: "John",
  lastName: "Doe",
  email: "",
  profileImage:
    "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
  profileCompletion: "60%",
  nextStep: "Update contact details",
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

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(initUser)

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useUser must be used inside UserProvider")
  }
  return context
}