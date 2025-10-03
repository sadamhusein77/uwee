// import MainLayout from '@/components/layouts/main-layout';
// import withRouteTitle from '@/hoc/withRouteTitle';
// import monitoringRoutes from './modules/monitoring.route';
// import { RequiredAuth } from './guard';
// import { lazy } from 'react';
// import { Navigate } from 'react-router-dom';
// const NotFoundPage = lazy(() => import('@/pages/not-found'));

// const allRoutes = [
//   ...monitoringRoutes,
//   {
//     path: '*',
//     element: <NotFoundPage />,
//     title: 'Page Not Found'
//   }
// ];

// const MainLayoutWithTitle = withRouteTitle(MainLayout, allRoutes);

// const MainRoutes = {
//   element: <RequiredAuth />,
//   children: [
//     {
//       index: true,
//       element: <Navigate to="/verification" replace />
//     },
//     {
//       path: '/dashboard',
//       element: <MainLayoutWithTitle isLogin />,
//       children: allRoutes
//     }
//   ]
// };

// export default MainRoutes;
