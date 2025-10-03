import MainLayout from "@/components/layouts/main-layout";
import withRouteTitle from "@/hoc/withRouteTitle";
import { lazy } from "react";
import { Navigate } from "react-router-dom";
import homeRoutes from "./modules/home.route";
const NotFoundPage = lazy(() => import("@/pages/not-found"));

const allRoutes = [
  ...homeRoutes,
  {
      index: true,
      element: <Navigate to="/home" replace />
  },
  {
    path: "*",
    element: <NotFoundPage />,
    title: "Page Not Found",
  },
];

const MainLayoutWithTitle = withRouteTitle(MainLayout, allRoutes);

const PublicRoutes = {
  path: "/",
  element: <MainLayoutWithTitle />,
  children: allRoutes,
};

export default PublicRoutes;
