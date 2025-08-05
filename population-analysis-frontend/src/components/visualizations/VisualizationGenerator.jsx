import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Alert,
  Grid,
  Divider,
} from "@mui/material";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import visualizationService from "../../services/visualizationService";
import dataService from "../../services/dataService";
import VisualizationDisplay from "./VisualizationDisplay";

function VisualizationGenerator() {
  const [datasets, setDatasets] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState("");
  const [vizTypes, setVizTypes] = useState({
    histogram: true,
    scatter: true,
    boxplot: true,
    correlation: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visualizations, setVisualizations] = useState([]);
  const [loadingDatasets, setLoadingDatasets] = useState(true);

  useEffect(() => {
    const fetchDatasets = async () => {
      try {
        const response = await dataService.getDatasets();
        setDatasets(response.processed_files || []);
      } catch (err) {
        setError("Failed to fetch datasets");
      } finally {
        setLoadingDatasets(false);
      }
    };

    fetchDatasets();
  }, []);

  const handleDatasetChange = (event) => {
    setSelectedDataset(event.target.value);
    setVisualizations([]);
  };

  const handleVizTypeChange = (event) => {
    setVizTypes({
      ...vizTypes,
      [event.target.name]: event.target.checked,
    });
  };

  const handleGenerateVisualizations = async () => {
    if (!selectedDataset) {
      setError("Please select a dataset");
      return;
    }

    const selectedVizTypes = Object.keys(vizTypes).filter(
      (key) => vizTypes[key]
    );
    if (selectedVizTypes.length === 0) {
      setError("Please select at least one visualization type");
      return;
    }

    setLoading(true);
    setError("");
    setVisualizations([]);

    try {
      const response = await visualizationService.generateVisualizations({
        dataset: selectedDataset,
        viz_types: selectedVizTypes,
      });

      setVisualizations(response.visualizations || []);
    } catch (err) {
      setError(
        err.response?.data?.error || "Failed to generate visualizations"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Card elevation={1} sx={{ mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
            Generate Visualizations
          </Typography>

          <Box sx={{ mb: 3 }}>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel id="dataset-select-label">Select Dataset</InputLabel>
              {/* FIX: Fixed Select component to properly handle loading state */}
              <Select
                labelId="dataset-select-label"
                value={selectedDataset}
                label="Select Dataset"
                onChange={handleDatasetChange}
                disabled={loadingDatasets}
              >
                {loadingDatasets ? (
                  <MenuItem value="">Loading datasets...</MenuItem>
                ) : (
                  [
                    <MenuItem key="empty" value="">
                      <em>Select a dataset</em>
                    </MenuItem>,
                    ...datasets.map((dataset) => (
                      <MenuItem key={dataset} value={dataset}>
                        {dataset}
                      </MenuItem>
                    )),
                  ]
                )}
              </Select>
            </FormControl>

            <Typography variant="subtitle1" gutterBottom>
              Visualization Types
            </Typography>

            <FormGroup row>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={vizTypes.histogram}
                    onChange={handleVizTypeChange}
                    name="histogram"
                  />
                }
                label="Histograms"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={vizTypes.scatter}
                    onChange={handleVizTypeChange}
                    name="scatter"
                  />
                }
                label="Scatter Plots"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={vizTypes.boxplot}
                    onChange={handleVizTypeChange}
                    name="boxplot"
                  />
                }
                label="Box Plots"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={vizTypes.correlation}
                    onChange={handleVizTypeChange}
                    name="correlation"
                  />
                }
                label="Correlation Heatmaps"
              />
            </FormGroup>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={
                loading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <ShowChartIcon />
                )
              }
              onClick={handleGenerateVisualizations}
              disabled={loading || !selectedDataset}
            >
              {loading ? "Generating..." : "Generate Visualizations"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {visualizations.length > 0 && (
        <Card elevation={1}>
          <CardContent sx={{ p: 15 }}>
            <Typography variant="h5" gutterBottom>
              Visualization Results
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={3}>
              {visualizations.map((viz, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <VisualizationDisplay visualization={viz} />
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default VisualizationGenerator;
