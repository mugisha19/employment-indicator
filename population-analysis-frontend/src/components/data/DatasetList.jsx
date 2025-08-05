import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Divider,
  Chip,
  Skeleton,
  Paper,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import BarChartIcon from "@mui/icons-material/BarChart";
import ModelTrainingIcon from "@mui/icons-material/ModelTraining";
import dataService from "../../services/dataService";
import ErrorMessage from "../common/ErrorMessage";
import { useNavigate } from "react-router-dom";

function DatasetList({ onSelect }) {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDatasets = async () => {
      try {
        const response = await dataService.getDatasets();
        setDatasets(response.processed_files || []);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch datasets. Please try again later.");
        setLoading(false);
      }
    };

    fetchDatasets();
  }, []);

  const handleNavigate = (route) => {
    navigate(route);
  };

  if (loading) {
    return (
      <Box sx={{ mt: 2 }}>
        {[1, 2, 3].map((item) => (
          <Paper key={item} sx={{ p: 2, mb: 2 }}>
            <Skeleton variant="text" width="60%" height={30} />
            <Skeleton variant="text" width="40%" height={20} sx={{ mb: 1 }} />
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Skeleton
                variant="circular"
                width={30}
                height={30}
                sx={{ mr: 1 }}
              />
              <Skeleton
                variant="circular"
                width={30}
                height={30}
                sx={{ mr: 1 }}
              />
              <Skeleton variant="circular" width={30} height={30} />
            </Box>
          </Paper>
        ))}
      </Box>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onClose={() => setError("")} />;
  }

  if (datasets.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: "center", mt: 2 }}>
        <Typography variant="body1" color="text.secondary">
          No datasets available. Upload a dataset to get started.
        </Typography>
      </Paper>
    );
  }

  return (
    <List sx={{ mt: 2 }}>
      {datasets.map((dataset, index) => (
        <Paper key={dataset} sx={{ mb: 2, overflow: "hidden" }}>
          <ListItem
            button
            onClick={() => onSelect && onSelect(dataset)}
            sx={{
              borderLeft: "4px solid",
              borderColor: "primary.main",
            }}
          >
            {/* FIX: Modified ListItemText to avoid nesting <div> inside <p> */}
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                {dataset}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
                <Chip
                  label="Processed"
                  size="small"
                  color="success"
                  variant="outlined"
                  sx={{ mr: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  Last modified: {new Date().toLocaleDateString()}
                </Typography>
              </Box>
            </Box>

            <ListItemSecondaryAction>
              <IconButton
                edge="end"
                aria-label="info"
                onClick={() => onSelect && onSelect(dataset)}
                sx={{ color: "info.main" }}
              >
                <InfoIcon />
              </IconButton>
              <IconButton
                edge="end"
                aria-label="visualize"
                onClick={() => handleNavigate("/visualizations")}
                sx={{ color: "secondary.main" }}
              >
                <BarChartIcon />
              </IconButton>
              <IconButton
                edge="end"
                aria-label="train model"
                onClick={() => handleNavigate("/models")}
                sx={{ color: "primary.main" }}
              >
                <ModelTrainingIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        </Paper>
      ))}
    </List>
  );
}

export default DatasetList;
