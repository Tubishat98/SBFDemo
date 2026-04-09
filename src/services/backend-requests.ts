import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { User, UserResponse } from "../model/User";
import type { EventCheckRegistrationResponse, EventDetailsResponse, EventRegistrationResponse } from "../model/Events";
import type { CaseCategoryType, CaseSubcategoryType, CaseType, CreateCaseType } from "../model/Cases";

const API_PROTOCOL: string = import.meta.env.VITE_BACKEND_API_PROTOCOL || 'http';
const API_URL: string = import.meta.env.VITE_BACKEND_API_URL || 'localhost:3000/api';
export const API_BASE_URL = `${API_PROTOCOL}://${API_URL}`;

export const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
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

export const getEventRegistered = async (userId: string | undefined, eventId: string | undefined): Promise<EventCheckRegistrationResponse> => {
  if (!userId || !eventId) {
    throw new Error("User and Event must be provided");
  }
  const response = await fetchJSON<EventCheckRegistrationResponse>(`${API_BASE_URL}/API/Event/CheckEventRegistration?contactId=${userId}&eventId=${eventId}`);
  return response;
}
export const useEventRegistered = (userId: string | undefined, eventId: string | undefined) => {
  return useQuery({
    queryKey: ["useEventRegistered", userId, eventId],
    queryFn: () => getEventRegistered(userId, eventId),
  });
}
export const registerToEvent = async (userId: string, eventId: string): Promise<EventRegistrationResponse> => {
  return fetchJSON<EventRegistrationResponse>(`${API_BASE_URL}/API/Event/RegisterEvent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contactId: userId, eventId: eventId }),
  });
}
export const getAllEventsRegistered = async (userId: string | undefined) => {
  const allEvents = await getEvents();
  const allEventsWithReg = await Promise.all(allEvents.map(async (e) => ({
    ...e,
    isRegistered: await getEventRegistered(userId, e.EventId),
  })));
  return allEventsWithReg.filter(e => e.isRegistered);
}
export const useAllEventsRegistered = (userId: string | undefined) => {
  return useQuery({
    queryKey: ["useAllEventsRegistered"],
    queryFn: () => getAllEventsRegistered(userId),
  });
}

export const postCreateCase = (caseData: CreateCaseType) => {
  return fetchJSON<Array<EventDetailsResponse>>(`${API_BASE_URL}/API/Case/CreateCase`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(caseData),
  });
}
export const getCaseCategories = () => {
  return fetchJSON<Array<CaseCategoryType>>(`${API_BASE_URL}/API/Case/GetCaseCategories`);
}
export const useCaseCategories = () => {
  return useQuery({
    queryKey: ["useCaseCategories"],
    queryFn: () => getCaseCategories(),
  });
}
export const getCaseSubCategoriesByCategory = (categoryId: string) => {
  return fetchJSON<Array<CaseSubcategoryType>>(`${API_BASE_URL}/API/Case/GetCaseSubCategoriesByCategory?categoryId=${categoryId}`);
}
export const useCaseSubcategories = (categoryIds?: string[]) => {
  return useQuery({
    queryKey: ["useCaseSubcategories", categoryIds],
    queryFn: async () => {
      if (!categoryIds) return null;
      const promises = categoryIds.map(async (id): Promise<[string, CaseSubcategoryType[]]> => [id, await getCaseSubCategoriesByCategory(id)])
      const values = await Promise.all(promises);
      const ret = Object.fromEntries(values);
      return ret;
    },
  });
}
export const getUserCases = (userId: string | undefined) => {
  if (!userId) {
    throw new Error("userId must be provided");
  }
  return fetchJSON<CaseType[]>(`${API_BASE_URL}/API/Case/GetCases?customerId=${userId}`);
}
export const useUserCases = (userId: string | undefined) => {
  return useQuery({
    queryKey: ["useUserCases", userId],
    queryFn: () => getUserCases(userId),
  });
}

export const getUserData = async (): Promise<User> => {
  console.log("Getting user...")
  const response = await fetchJSON<UserResponse>(`${API_BASE_URL}/API/Contact/GetContactById?id=ae09b397-a52e-f111-88b4-6045bd0107fe`);
  return {
    id: response.ContactId,
    firstName: response.FirstName,
    lastName: response.LastName,
    email: response.EmailAddress1,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
    profileCompletion: "60%",
    nextStep: "Update contact details",
    language: "en",
    intrests: response.PwcCustomerInterests,
  }

}
export const updateUserData = async (user: User): Promise<User> => {
  //return fetchJSON<any>(`${API_BASE_URL}/user`);
  console.log("Updating user...", user)
  return getUserData();
}
export const updateUserInterests = async (interestIds: number[]): Promise<void> => {
  await fetchJSON<void>(`${API_BASE_URL}/API/Contact/EditCustomerInterest`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(interestIds),
  });
}
export const useUserData = () => {
  return useCrud<string, User>("user-data", "ae09b397-a52e-f111-88b4-6045bd0107fe", getUserData, updateUserData);
}
