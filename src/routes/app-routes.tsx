import {  RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/main-layout';
import HomePage from '../pages/HomePage/HomePage'
import ComplaintsAndCasesPage from '../pages/Complaints&Cases/ComplaintsAndCasesPage';
import NewCasePage from '../pages/Complaints&Cases/NewCasePage';
import LandingPage from "../pages/RegisterPage/LandingPage";
import LetsGetStarted from "../pages/RegisterPage/LetsGetStarted";
import OtpPage from "../pages/RegisterPage/OtpPage";
import RegisterNamePage from "../pages/RegisterPage/RegisterNamePage";
import DobGenderPage from "../pages/RegisterPage/DobGenderPage";
import ContactDetails from "../pages/RegisterPage/ContactDetails";
import ChooseInterestsPage from "../pages/RegisterPage/intrests";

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
        {
          path:'/complaints-and-cases',
          element:<ComplaintsAndCasesPage/>

        },
        {
          path:'/new-case-request',
          element:<NewCasePage/> 
        }
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}
