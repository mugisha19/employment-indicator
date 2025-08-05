import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
} from "@mui/material";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import dataService from "../../services/dataService";
import ErrorMessage from "../common/ErrorMessage";

const COLORS = [
  "#2c387e",
  "#33ab9f",
  "#f50057",
  "#ff9800",
  "#8bc34a",
  "#9c27b0",
  "#795548",
];

function ChartsDisplay({ dataset }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chartType, setChartType] = useState(0);
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");
  const [numericColumns, setNumericColumns] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!dataset) return;

      setLoading(true);
      setError("");
      try {
        const result = await dataService.getDatasetInfo(dataset);
        setData(result);

        // Find numeric columns
        const numCols = Object.keys(result.dtypes).filter(
          (col) =>
            ["int64", "float64"].includes(result.dtypes[col]) &&
            col !== "Year Code" &&
            col !== "Area Code (M49)" &&
            col !== "Element Code" &&
            col !== "Item Code"
        );

        setNumericColumns(numCols);

        if (numCols.length > 0) {
          setXAxis(numCols[0]);
          setYAxis(numCols.length > 1 ? numCols[1] : numCols[0]);
        }
      } catch (err) {
        setError("Failed to fetch dataset for charts");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dataset]);

  const handleChartTypeChange = (event, newValue) => {
    setChartType(newValue);
  };

  const handleXAxisChange = (event) => {
    setXAxis(event.target.value);
  };

  const handleYAxisChange = (event) => {
    setYAxis(event.target.value);
  };

  if (!dataset) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Select a dataset to view interactive charts.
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

  if (!data || !data.head || numericColumns.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          No chart data available for this dataset.
        </Typography>
      </Paper>
    );
  }

  const chartData = data.head.map((row) => ({
    ...row,
    // Ensure numeric values are properly converted
    ...Object.fromEntries(
      numericColumns.map((col) => [col, parseFloat(row[col])])
    ),
  }));

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Interactive Charts for {dataset}
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth size="small">
            <InputLabel id="x-axis-label">X Axis</InputLabel>
            <Select
              labelId="x-axis-label"
              value={xAxis}
              label="X Axis"
              onChange={handleXAxisChange}
            >
              {numericColumns.map((col) => (
                <MenuItem key={col} value={col}>
                  {col}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={4}>
          <FormControl fullWidth size="small">
            <InputLabel id="y-axis-label">Y Axis</InputLabel>
            <Select
              labelId="y-axis-label"
              value={yAxis}
              label="Y Axis"
              onChange={handleYAxisChange}
            >
              {numericColumns.map((col) => (
                <MenuItem key={col} value={col}>
                  {col}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Tabs value={chartType} onChange={handleChartTypeChange} sx={{ mb: 2 }}>
        <Tab label="Bar Chart" />
        <Tab label="Line Chart" />
        <Tab label="Pie Chart" />
      </Tabs>

      <Box sx={{ height: 400, width: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 0 ? (
            <BarChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xAxis} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={yAxis} fill="#2c387e" />
            </BarChart>
          ) : chartType === 1 ? (
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xAxis} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey={yAxis}
                stroke="#33ab9f"
                activeDot={{ r: 8 }}
              />
            </LineChart>
          ) : (
            <PieChart>
              <Pie
                data={chartData}
                nameKey={xAxis}
                dataKey={yAxis}
                cx="50%"
                cy="50%"
                outerRadius={150}
                fill="#8884d8"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          )}
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}

export default ChartsDisplay;
