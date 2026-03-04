import {  RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/main-layout';
import HomePage from '../pages/HomePage/HomePage'

export default function ApplicationRoutes() {
    const routes = createBrowserRouter([
      {
        element: <MainLayout />,
        children: [
          {
            path: '/',
            element: <HomePage/>
          },
          // {
          //   path:'/',
          //   element:<HomePage/>

          // }
        ]
      }
    ]);
    return <RouterProvider router={routes} />;
  }
  