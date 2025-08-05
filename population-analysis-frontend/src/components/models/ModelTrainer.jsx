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
  TextField,
  CircularProgress,
  Alert,
  Chip,
  Paper,
  Divider,
  Stack,
  Autocomplete,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import modelService from "../../services/modelService";
import dataService from "../../services/dataService";

function ModelTrainer() {
  const [datasets, setDatasets] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState("");
  const [target, setTarget] = useState("");
  const [features, setFeatures] = useState([]);
  const [availableColumns, setAvailableColumns] = useState([]);
  const [modelType, setModelType] = useState("regression");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);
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

  const handleDatasetChange = async (event) => {
    const dataset = event.target.value;
    setSelectedDataset(dataset);
    setTarget("");
    setFeatures([]);

    if (dataset) {
      try {
        const info = await dataService.getDatasetInfo(dataset);
        setAvailableColumns(info.columns || []);
      } catch (err) {
        setError("Failed to fetch dataset information");
      }
    } else {
      setAvailableColumns([]);
    }
  };

  const handleTrainModel = async () => {
    if (!selectedDataset) {
      setError("Please select a dataset");
      return;
    }

    if (!target) {
      setError("Please select a target variable");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(null);

    try {
      const response = await modelService.trainModel({
        dataset: selectedDataset,
        target,
        features: features.length > 0 ? features : undefined,
        model_type: modelType,
      });

      setSuccess(response.model_info);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to train model");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card elevation={1} sx={{ mb: 4 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
          Train a Machine Learning Model
        </Typography>

        <Box sx={{ mb: 3 }}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="dataset-select-label">Select Dataset</InputLabel>
            <Select
              labelId="dataset-select-label"
              value={selectedDataset}
              label="Select Dataset"
              onChange={handleDatasetChange}
              disabled={loadingDatasets}
            >
              {loadingDatasets ? (
                <MenuItem value="">
                  <CircularProgress size={20} sx={{ mr: 1 }} /> Loading
                  datasets...
                </MenuItem>
              ) : (
                <>
                  <MenuItem value="">
                    <em>Select a dataset</em>
                  </MenuItem>
                  {datasets.map((dataset) => (
                    <MenuItem key={dataset} value={dataset}>
                      {dataset}
                    </MenuItem>
                  ))}
                </>
              )}
            </Select>
          </FormControl>

          {selectedDataset && (
            <>
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel id="model-type-label">Model Type</InputLabel>
                <Select
                  labelId="model-type-label"
                  value={modelType}
                  label="Model Type"
                  onChange={(e) => setModelType(e.target.value)}
                >
                  <MenuItem value="regression">Regression</MenuItem>
                  <MenuItem value="classification">Classification</MenuItem>
                  <MenuItem value="clustering">Clustering</MenuItem>
                </Select>
              </FormControl>

              {modelType !== "clustering" && (
                <FormControl fullWidth sx={{ mb: 3 }}>
                  <InputLabel id="target-select-label">
                    Target Variable
                  </InputLabel>
                  <Select
                    labelId="target-select-label"
                    value={target}
                    label="Target Variable"
                    onChange={(e) => setTarget(e.target.value)}
                  >
                    <MenuItem value="">
                      <em>Select target variable</em>
                    </MenuItem>
                    {availableColumns.map((column) => (
                      <MenuItem key={column} value={column}>
                        {column}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}

              <FormControl fullWidth sx={{ mb: 3 }}>
                <Autocomplete
                  multiple
                  id="features-select"
                  options={availableColumns.filter((col) => col !== target)}
                  value={features}
                  onChange={(event, newValue) => {
                    setFeatures(newValue);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Features (Optional)"
                      placeholder="Select features"
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        variant="outlined"
                        label={option}
                        {...getTagProps({ index })}
                        key={option}
                      />
                    ))
                  }
                />
              </FormControl>
            </>
          )}
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        {success && (
          <Paper
            variant="outlined"
            sx={{ p: 2, mb: 3, bgcolor: "success.light" }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
              Model Trained Successfully!
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={1}>
              <Typography variant="body2">
                <strong>Model Name:</strong> {success.name}
              </Typography>
              <Typography variant="body2">
                <strong>Type:</strong> {success.type}
              </Typography>
              {success.metrics &&
                Object.entries(success.metrics).map(([key, value]) => (
                  <Typography key={key} variant="body2">
                    <strong>{key.toUpperCase()}:</strong>{" "}
                    {typeof value === "number" ? value.toFixed(4) : value}
                  </Typography>
                ))}
            </Stack>
          </Paper>
        )}

        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            variant="contained"
            color="primary"
            startIcon={
              loading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <PlayArrowIcon />
              )
            }
            onClick={handleTrainModel}
            disabled={
              loading ||
              !selectedDataset ||
              (modelType !== "clustering" && !target)
            }
          >
            {loading ? "Training..." : "Train Model"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ModelTrainer;
