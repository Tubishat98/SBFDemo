import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/main-layout';
import Demo from '../pages/Demo'
import MapLayout from '../layout/map-layout';

export default function ApplicationRoutes() {
    const routes = createBrowserRouter([
      {
        element: <MainLayout />,
        children: [
          {
            path: '/',
            element: <Navigate to="/" />
          },
          {
            path:'/start',
            element:<Demo/>

          },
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
  