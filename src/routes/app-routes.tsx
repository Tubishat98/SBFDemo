import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/main-layout";
import HomePage from "../pages/HomePage/HomePage";
import LandingPage from "../pages/LandingPage";
import LetsGetStarted from "../pages/LetsGetStarted";

export default function ApplicationRoutes() {
  const routes = createBrowserRouter([
    {
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: <LandingPage />,
        },
        {
          path: "/home",
          element: <HomePage />,
        },
        {
          path: "/lets-get-started",
          element: <LetsGetStarted />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}
