import { BASE_URL } from "../config/axios-config";
import axios from "axios";
import type { User } from "../model/User";
 

export const getUserData = async (): Promise<User> => {
  try {
    const response = await axios.get<any>(`${BASE_URL}/user`);
     return response.data;
  } catch (error) {
    console.log('[Error calling API]', error);
    throw error;
  }
};
