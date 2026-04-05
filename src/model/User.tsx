import type { Language } from "../locales";

export type IdName = {
  Id: number,
  Name: string,
};

export interface User {
  firstName: string;
  lastName?: string;
  email?: string;
  id: string;
  profileImage?: string;
  phone?: string;
  intrests?: IdName[];
  profileCompletion?: string;
  nextStep?: string;
  language?: Language;
}

export type UserResponse = {
    ContactId: string,
    FirstName: string,
    LastName: string,
    PwcPersona: IdName,
    PwcCustomerInterests: IdName[],
    EmailAddress1: string,
    MobilePhone: string,
};