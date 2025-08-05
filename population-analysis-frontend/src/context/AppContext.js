import React, { createContext, useState, useContext, useEffect } from "react";
import dataService from "../services/dataService";
import modelService from "../services/modelService";

// Create context
const AppContext = createContext();

// Context provider
export const AppProvider = ({ children }) => {
  const [datasets, setDatasets] = useState([]);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Function to refresh data
  const refreshData = () => setRefreshTrigger((prev) => prev + 1);

  // Fetch data on mount and when refresh is triggered
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Fetch datasets
        const datasetsResponse = await dataService.getDatasets();
        setDatasets(datasetsResponse.processed_files || []);

        // Fetch models
        const modelsResponse = await modelService.getModels();
        setModels(modelsResponse || []);
      } catch (err) {
        console.error("Error fetching app data:", err);
        setError("Failed to load application data. Please refresh the page.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [refreshTrigger]);

  // Context value
  const contextValue = {
    datasets,
    models,
    loading,
    error,
    refreshData,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};

// Custom hook to use the context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

export default AppContext;
