import { createBrowserRouter, Navigate } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Layout from "../components/Layout";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/list-post" replace />,
  },
  {
    path: "/list-post",
    element: <Layout />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
