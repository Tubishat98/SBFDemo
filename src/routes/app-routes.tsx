import { RouterProvider, createBrowserRouter } from "react-router-dom";
import LandingPage from "../pages/RegisterPage/LandingPage";
import LetsGetStarted from "../pages/RegisterPage/LetsGetStarted";
import OtpPage from "../pages/RegisterPage/OtpPage";
import RegisterNamePage from "../pages/RegisterPage/RegisterNamePage";
import DobGenderPage from "../pages/RegisterPage/DobGenderPage";
import ContactDetails from "../pages/RegisterPage/ContactDetails";
import ChooseInterestsPage from "../pages/RegisterPage/intrests";
import MapLayout from "../layout/map-layout";

import HomePage from "../pages/HomePage/HomePage";
import MainLayout from "../layout/main-layout";
import AuthLayout from "../layout/auth-layout";
import ComplaintsAndCasesPage from "../pages/Complaints&Cases/ComplaintsAndCasesPage";
import NewCasePage from "../pages/Complaints&Cases/NewCasePage";
import NotFoundPage from "../pages/NotFoundPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import ActivitiesPage from "../pages/Activities/ActivitiesPage";
import { API_BASE_URL } from "../services/backend-requests";
import { useUser } from "../context/UserContext";
import ConstructionPage from "../pages/ConstructionPage";

export default function ApplicationRoutes() {
  const { data: user } = useUser();

  const routes = createBrowserRouter([
    {
      element: <AuthLayout />,
      children: [
        {
          path: "/",
          element: <LandingPage />,
        },
        {
          path: "/lets-get-started",
          element: <LetsGetStarted />,
        },
        {
          path: "/otp",
          element: <OtpPage />,
        },
        {
          path: "/name",
          element: <RegisterNamePage />,
        },
        {
          path: "/personal-info",
          element: <DobGenderPage />,
        },
        {
          path: "/contact-details",
          element: <ContactDetails />,
        },
        {
          path: "/intrests",
          element: <ChooseInterestsPage />,
        },
      ],
    },
    {
      element: <MainLayout />,
      children: [
        { path: "/home", element: <HomePage /> },
        {
          path: "/complaints-and-cases",
          element: <ComplaintsAndCasesPage />,
          loader: async () => {
            if (!user) {
              throw new Response("Access not permitted", { status: 403 });
            }

            const res = await fetch(`${API_BASE_URL}/API/Case/GetCases?customerId=${user.id}`);

            if (!res.ok) {
              throw new Response(res.statusText, { status: res.status, statusText: res.statusText });
            }

            return res.json();
          },
        },
        {
          path: "/new-case-request",
          element: <NewCasePage />,
        },
        {
          path: "/activities/:id",
          element: <ActivitiesPage />,
          loader: async ({ params }) => {
            const { id } = params;

            if (!id) {
              throw new Response("Not Found", { status: 404 });
            }

            const res = await fetch(`${API_BASE_URL}/API/Event/GetEventById?id=${id}`);

            if (!res.ok) {
              throw new Response(res.statusText, { status: res.status, statusText: res.statusText });
            }

            return res.json();
          },
        },
        {
          path: "/map",
          element: <MapLayout />,
          children: [
            { index: true, element: <></> },
            { path: ":area", element: <></> },
          ],
        },
        {
          path: "/messages",
          element: <ConstructionPage />,
        },
        {
          path: "/files",
          element: <ConstructionPage />,
        },
        {
          path: "/boulevard-guide",
          element: <ConstructionPage />,
        },
        {
          path: "/activity-tracking",
          element: <ConstructionPage />,
        },
        {
          path: "/all-destinations",
          element: <ConstructionPage />,
        },
        {
          path: "/stay-in-touch",
          element: <ConstructionPage />,
        },
        {
          path: "/profile",
          element: <ProfilePage />,
        },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}
