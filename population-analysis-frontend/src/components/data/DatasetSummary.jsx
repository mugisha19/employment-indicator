import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Divider,
  Chip,
  CircularProgress,
  Card,
  CardContent,
} from "@mui/material";
import StorageIcon from "@mui/icons-material/Storage";
import SummarizeIcon from "@mui/icons-material/Summarize";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import dataService from "../../services/dataService";
import ErrorMessage from "../common/ErrorMessage";
import { formatNumber } from "../../utils/formatters";

function DatasetSummary({ datasetName }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSummary = async () => {
      if (!datasetName) {
        setLoading(false);
        return;
      }

      try {
        const data = await dataService.getDatasetInfo(datasetName);
        setSummary(data);
      } catch (err) {
        setError("Failed to fetch dataset summary");
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [datasetName]);

  if (!datasetName) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Select a dataset to view summary statistics.
        </Typography>
      </Paper>
    );
  }
  const formatNumber = (num, decimals = 2) => {
    if (num === undefined || num === null || isNaN(num)) {
      return "N/A";
    }
    return typeof num === "number"
      ? num.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : "N/A";
  };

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

  if (!summary) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          No summary information available for this dataset.
        </Typography>
      </Paper>
    );
  }

  // Find numeric columns with statistics
  const numericColumns = Object.keys(summary.summary_stats || {});

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <StorageIcon color="primary" sx={{ mr: 1 }} />
          <Typography variant="h6">{datasetName} Summary</Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <Card variant="outlined">
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <SummarizeIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="subtitle1">Dataset Size</Typography>
                </Box>
                <Typography variant="h4" sx={{ mt: 2 }}>
                  {formatNumber(summary.rows, 0)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Rows
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card variant="outlined">
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <AnalyticsIcon color="secondary" sx={{ mr: 1 }} />
                  <Typography variant="subtitle1">Dimensions</Typography>
                </Box>
                <Typography variant="h4" sx={{ mt: 2 }}>
                  {summary.columns?.length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Columns
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card variant="outlined">
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <PeopleAltIcon color="info" sx={{ mr: 1 }} />
                  <Typography variant="subtitle1">Data Quality</Typography>
                </Box>
                <Typography variant="h4" sx={{ mt: 2 }}>
                  {Object.values(summary.missing_values || {}).reduce(
                    (a, b) => a + b,
                    0
                  ) === 0
                    ? "100%"
                    : `${(
                        100 -
                        (Object.values(summary.missing_values || {}).reduce(
                          (a, b) => a + b,
                          0
                        ) /
                          (summary.rows * summary.columns.length)) *
                          100
                      ).toFixed(1)}%`}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Completeness
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {numericColumns.length > 0 && (
          <>
            <Typography variant="subtitle1" gutterBottom sx={{ mt: 4, mb: 2 }}>
              Statistical Summary
            </Typography>

            <Grid container spacing={2}>
              {numericColumns.slice(0, 6).map((column) => (
                <Grid item xs={12} sm={6} md={4} key={column}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="subtitle2" noWrap title={column}>
                      {column}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <Grid container spacing={1}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Mean
                        </Typography>
                        <Typography variant="body2">
                          {formatNumber(summary.summary_stats[column].mean)}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Median
                        </Typography>
                        <Typography variant="body2">
                          {formatNumber(summary.summary_stats[column].median)}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Min
                        </Typography>
                        <Typography variant="body2">
                          {formatNumber(summary.summary_stats[column].min)}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Max
                        </Typography>
                        <Typography variant="body2">
                          {formatNumber(summary.summary_stats[column].max)}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Std Dev
                        </Typography>
                        <Typography variant="body2">
                          {formatNumber(summary.summary_stats[column].std)}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Paper>
    </Box>
  );
}

export default DatasetSummary;
