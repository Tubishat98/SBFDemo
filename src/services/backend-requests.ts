import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { User } from "../model/User";
import type { EventDetailsResponse } from "../model/Events";

const API_PROTOCOL: string = import.meta.env.VITE_BACKEND_API_PROTOCOL || 'http';
const API_URL: string = import.meta.env.VITE_BACKEND_API_URL || 'localhost:3000/api';
export const API_BASE_URL = `${API_PROTOCOL}://${API_URL}`;

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
const fetchJSON = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(res.statusText);
  const json = await res.json();
  return json;
};
function useCrud<P, T>(
  key: string,
  params: P,
  get: (params: P) => Promise<T>,
  put: (params: T) => Promise<T>,
) {
  const queryClient = useQueryClient();
  const queryKey = [key, params];

  const query = useQuery({
    queryKey: queryKey,
    queryFn: () => get(params),
    enabled: Boolean(params),
  });

  const mutation = useMutation({
    mutationFn: (params: T) => put(params),
    onSuccess: (updatedObject) => {
      queryClient.setQueryData(queryKey, updatedObject);
    },
  });

  return {
    data: query.data,
    error: query.error || mutation.error,
    isFetching: query.isFetching,
    isUpdating: mutation.isPending,
    isLoading: query.isFetching || mutation.isPending,
    refetch: query.refetch,
    update: mutation.mutate,
    updateAsync: mutation.mutateAsync,
  };
}

export const getEvents = () => {
  return fetchJSON<Array<EventDetailsResponse>>(`${API_BASE_URL}/API/Event/GetEvents`);
}
export const useEvents = () => {
  return useQuery({
    queryKey: ["useEvents"],
    queryFn: () => getEvents(),
  });
}

export const getUserData = async (id: string): Promise<User> => {
  //return fetchJSON<any>(`${API_BASE_URL}/user`);
  console.log("Getting user...")
  await sleep(2000);
  return {
    id: "12345",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@pwc.com",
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
}
export const updateUserData = async (user: User): Promise<User> => {
  //return fetchJSON<any>(`${API_BASE_URL}/user`);
  console.log("Updating user...")
  await sleep(2000);
  return {
    id: "12345",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@pwc.com",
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
}
export const useUserData = (id: string) => {
  return useCrud<string, User>("user-data", id, getUserData, updateUserData);
}