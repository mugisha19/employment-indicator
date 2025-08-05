import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Divider,
  Grid,
  Chip,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import modelService from "../../services/modelService";
import ErrorMessage from "../common/ErrorMessage";

function PredictionForm({ model }) {
  const [inputValues, setInputValues] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    if (model && model.features) {
      // Initialize input values with empty strings
      const initialValues = {};
      model.features.forEach((feature) => {
        initialValues[feature] = "";
      });
      setInputValues(initialValues);
      setPrediction(null);
    }
  }, [model]);

  if (!model) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Select a model to make predictions.
        </Typography>
      </Paper>
    );
  }

  const handleInputChange = (feature, value) => {
    setInputValues({
      ...inputValues,
      [feature]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPrediction(null);

    // Convert string inputs to numbers where possible
    const processedInputs = {};
    for (const [key, value] of Object.entries(inputValues)) {
      const numValue = parseFloat(value);
      processedInputs[key] = isNaN(numValue) ? value : numValue;
    }

    try {
      const result = await modelService.makePrediction({
        model_name: model.name,
        input_data: processedInputs,
      });

      setPrediction(result.prediction);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Failed to make prediction. Please check your input values."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Make Prediction with {model.name}
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Chip
          label={model.type.charAt(0).toUpperCase() + model.type.slice(1)}
          color={
            model.type === "regression"
              ? "primary"
              : model.type === "classification"
              ? "secondary"
              : "info"
          }
          size="small"
          sx={{ mr: 1 }}
        />

        {model.target && (
          <Chip
            label={`Target: ${model.target}`}
            variant="outlined"
            size="small"
          />
        )}
      </Box>

      <Divider sx={{ mb: 3 }} />

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          {model.features &&
            model.features.map((feature) => (
              <Grid item xs={12} sm={6} key={feature}>
                <TextField
                  label={feature}
                  fullWidth
                  value={inputValues[feature] || ""}
                  onChange={(e) => handleInputChange(feature, e.target.value)}
                  required
                  size="small"
                  variant="outlined"
                />
              </Grid>
            ))}
        </Grid>

        {error && (
          <ErrorMessage
            message={error}
            onClose={() => setError("")}
            sx={{ mt: 2 }}
          />
        )}

        {prediction !== null && (
          <Alert severity="success" sx={{ mt: 2 }}>
            <Typography variant="subtitle2">Prediction Result:</Typography>
            <Typography variant="h6">
              {typeof prediction === "number"
                ? prediction.toFixed(4)
                : prediction}
            </Typography>
          </Alert>
        )}

        <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            startIcon={
              loading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <PlayArrowIcon />
              )
            }
            disabled={loading}
          >
            {loading ? "Processing..." : "Make Prediction"}
          </Button>
        </Box>
      </form>
    </Paper>
  );
}

export default PredictionForm;
