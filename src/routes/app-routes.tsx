import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/main-layout';
import Demo from '../pages/Demo'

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

          }
        ]
      }
    ]);
    return <RouterProvider router={routes} />;
  }
  