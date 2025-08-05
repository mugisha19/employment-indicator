import React from "react";
import { Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DataManagement from "./pages/DataManagement";
import ModelManagement from "./pages/ModelManagement";
import Visualizations from "./pages/Visualizations";
import PowerBIIntegration from "./pages/PowerBIIntegration";

const routes = [
  {
    path: "/",
    element: <Dashboard />,
    exact: true,
  },
  {
    path: "/data",
    element: <DataManagement />,
  },
  {
    path: "/models",
    element: <ModelManagement />,
  },
  {
    path: "/visualizations",
    element: <Visualizations />,
  },
  {
    path: "/powerbi",
    element: <PowerBIIntegration />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];

export default routes;
