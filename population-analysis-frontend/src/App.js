import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Header from "./components/common/Header";
import Sidebar from "./components/common/Sidebar";
import Dashboard from "./pages/Dashboard";
import DataManagement from "./pages/DataManagement";
import ModelManagement from "./pages/ModelManagement";
import Visualizations from "./pages/Visualizations";
import PowerBIIntegration from "./pages/PowerBIIntegration";

function App() {
  const [open, setOpen] = React.useState(true);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <Router>
      <Box sx={{ display: "flex" }}>
        <Header open={open} toggleDrawer={toggleDrawer} />
        <Sidebar open={open} />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            mt: 8,
            ml: open ? 0 : -30,
            transition: "margin 0.2s ease-in-out",
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/data" element={<DataManagement />} />
            <Route path="/models" element={<ModelManagement />} />
            <Route path="/visualizations" element={<Visualizations />} />
            <Route path="/powerbi" element={<PowerBIIntegration />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
