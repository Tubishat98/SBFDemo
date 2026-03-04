import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/main-layout";
import HomePage from "../pages/HomePage";
import Splash from "../pages/Splash";

export default function ApplicationRoutes() {
  const routes = createBrowserRouter([
    {
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: <Splash />,
        },
        {
          path: "/home",
          element: <HomePage />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}
