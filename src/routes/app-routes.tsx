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

export default function ApplicationRoutes() {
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
        },
        {
          path: "/new-case-request",
          element: <NewCasePage />,
        },
        {
          path: "/map",
          element: <MapLayout />,
          children: [
            { index: true, element: <></> },
            {
              path: ":area",
              element: (
                <>
                  <p style={{ top: "50%", left: 0 }}>iiiiiiiiii</p>
                  <p style={{ top: "50%", right: 0 }}>jjjjjjjjjj</p>
                </>
              ),
            },
          ],
        },
        {
          path: "/profile",
          element: <ProfilePage />,
        },
        {
          path: "/map",
          element: <MapLayout />,
          children: [
            { index: true, element: <></> },
            {
              path: ":area",
              element: (
                <>
                  <p style={{ top: "50%", left: 0 }}>iiiiiiiiii</p>
                  <p style={{ top: "50%", right: 0 }}>jjjjjjjjjj</p>
                </>
              ),
            },
          ],
        },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}
