import {  RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/main-layout';
import HomePage from '../pages/HomePage/HomePage'
import MapLayout from '../layout/map-layout';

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
      },
      {
        path: "/map",
        element: <MapLayout />,
        children: [
          { index: true, element: <></> },
          { path: ":city", element: <>
            <p style={{top: "50%", left: 0}}>iiiiiiiiii</p>
            <p style={{top: "50%", right: 0}}>jjjjjjjjjj</p>
          </> },
        ],
      },
    ]);
    return <RouterProvider router={routes} />;
  }
  