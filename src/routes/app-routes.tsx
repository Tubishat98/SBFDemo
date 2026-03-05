import {  RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/main-layout';
import HomePage from '../pages/HomePage/HomePage'
import ComplaintsAndCasesPage from '../pages/Complaints&Cases/ComplaintsAndCasesPage';
import NewCasePage from '../pages/Complaints&Cases/NewCasePage';

export default function ApplicationRoutes() {
    const routes = createBrowserRouter([
      {
        element: <MainLayout />,
        children: [
          {
            path: '/',
            element: <HomePage/>
          },
          {
            path:'/complaints-and-cases',
            element:<ComplaintsAndCasesPage/>

          },
          {
            path:'/new-case-request',
            element:<NewCasePage/> 
          }
        
        ]
      }
    ]);
    return <RouterProvider router={routes} />;
  }
  