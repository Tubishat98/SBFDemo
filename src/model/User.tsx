import type { Language } from "../locales";

export interface User {
  firstName: string;
  lastName?: string;
  email?: string;
  id: string;
  profileImage?: string;
  phone?: string;
  intrests?: string[];
  profileCompletion?: string;
  nextStep?: string;
  language?: Language;
}
