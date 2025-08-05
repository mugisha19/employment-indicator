import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
  Grid,
  CircularProgress,
  Button,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import BarChartIcon from "@mui/icons-material/BarChart";
import ModelTrainingIcon from "@mui/icons-material/ModelTraining";
import dataService from "../../services/dataService";
import ErrorMessage from "../common/ErrorMessage";
import { useNavigate } from "react-router-dom";

function DatasetDetails({ datasetName }) {
  const [dataset, setDataset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDatasetDetails = async () => {
      if (!datasetName) {
        setLoading(false);
        return;
      }

      try {
        const data = await dataService.getDatasetInfo(datasetName);
        setDataset(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch dataset details. Please try again later.");
        setLoading(false);
      }
    };

    fetchDatasetDetails();
  }, [datasetName]);

  // Safe formatter for numbers with undefined checks
  const formatNumber = (num) => {
    if (num === undefined || num === null) return "0";
    return num.toLocaleString();
  };

  if (!datasetName) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Select a dataset to view details.
        </Typography>
      </Paper>
    );
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onClose={() => setError("")} />;
  }

  if (!dataset) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Dataset details not available.
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          {dataset.filename || "Dataset"}
        </Typography>

        {/* FIX: Updated Grid props to use MUI v5 syntax */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} md={3}>
            <Typography variant="body2" color="text.secondary">
              Rows
            </Typography>
            <Typography variant="h6">{formatNumber(dataset.rows)}</Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="body2" color="text.secondary">
              Columns
            </Typography>
            <Typography variant="h6">
              {dataset.columns ? dataset.columns.length : 0}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="body2" color="text.secondary">
              Actions
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Button
                startIcon={<BarChartIcon />}
                variant="outlined"
                size="small"
                sx={{ mr: 1 }}
                onClick={() => navigate("/visualizations")}
              >
                Visualize
              </Button>
              <Button
                startIcon={<ModelTrainingIcon />}
                variant="outlined"
                size="small"
                onClick={() => navigate("/models")}
              >
                Train Model
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" gutterBottom>
          Data Preview
        </Typography>

        <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                {dataset.columns &&
                  dataset.columns.slice(0, 5).map((column) => (
                    <TableCell key={column}>
                      <Typography variant="body2" fontWeight="bold">
                        {column}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {dataset.dtypes && dataset.dtypes[column]}
                      </Typography>
                    </TableCell>
                  ))}
                {dataset.columns && dataset.columns.length > 5 && (
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      +{dataset.columns.length - 5} more
                    </Typography>
                  </TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {dataset.head &&
                dataset.head.map((row, index) => (
                  <TableRow key={index}>
                    {dataset.columns &&
                      dataset.columns
                        .slice(0, 5)
                        .map((column) => (
                          <TableCell key={column}>
                            {row[column] !== null && row[column] !== undefined
                              ? String(row[column]).substring(0, 50)
                              : "null"}
                          </TableCell>
                        ))}
                    {dataset.columns && dataset.columns.length > 5 && (
                      <TableCell>...</TableCell>
                    )}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography variant="subtitle1" gutterBottom>
          Column Information
        </Typography>

        <Grid container spacing={2}>
          {dataset.columns &&
            dataset.columns.map((column) => (
              <Grid item xs={12} md={4} key={column}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="body2" fontWeight="bold" noWrap>
                    {column}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    component="div"
                  >
                    Type: {dataset.dtypes && dataset.dtypes[column]}
                  </Typography>
                  {dataset.summary_stats && dataset.summary_stats[column] && (
                    <Box sx={{ mt: 1 }}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        component="div"
                      >
                        Mean:{" "}
                        {dataset.summary_stats[column].mean !== undefined
                          ? dataset.summary_stats[column].mean.toFixed(2)
                          : "N/A"}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        component="div"
                      >
                        Min:{" "}
                        {dataset.summary_stats[column].min !== undefined
                          ? dataset.summary_stats[column].min.toFixed(2)
                          : "N/A"}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        component="div"
                      >
                        Max:{" "}
                        {dataset.summary_stats[column].max !== undefined
                          ? dataset.summary_stats[column].max.toFixed(2)
                          : "N/A"}
                      </Typography>
                    </Box>
                  )}
                </Paper>
              </Grid>
            ))}
        </Grid>
      </Paper>
    </Box>
  );
}

export default DatasetDetails;
