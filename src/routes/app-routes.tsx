import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/main-layout';
import Demo from '../pages/Demo'
import MapPage from '../pages/MapPage';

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
          {
            path:'/map',
            element:<MapPage/>

          },
        ]
      }
    ]);
    return <RouterProvider router={routes} />;
  }
  