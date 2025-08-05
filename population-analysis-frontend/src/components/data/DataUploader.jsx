import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  LinearProgress,
  Alert,
  Stack,
  IconButton,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import dataService from "../../services/dataService";

function DataUploader({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [progress, setProgress] = useState(0);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
    setError("");
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setError("");
    }
  };

  const validateFile = (file) => {
    const validTypes = [
      "text/csv",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
    ];
    if (!validTypes.includes(file.type)) {
      setError("Please upload a valid CSV or Excel file");
      return false;
    }
    return true;
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file to upload");
      return;
    }

    if (!validateFile(file)) {
      return;
    }

    setLoading(true);
    setProgress(0);
    setError("");
    setSuccess("");

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prevProgress) => {
        const newProgress = prevProgress + 10;
        return newProgress >= 90 ? 90 : newProgress;
      });
    }, 300);

    try {
      const response = await dataService.uploadDataset(file);
      clearInterval(progressInterval);
      setProgress(100);
      setSuccess("File uploaded and processed successfully!");

      if (onUploadSuccess) {
        onUploadSuccess(response);
      }

      setTimeout(() => {
        setProgress(0);
        setFile(null);
      }, 2000);
    } catch (err) {
      clearInterval(progressInterval);
      setProgress(0);
      setError(
        err.response?.data?.error || "Failed to upload file. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setError("");
    setSuccess("");
    setProgress(0);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        border: "1px dashed",
        borderColor: "grey.300",
        bgcolor: "background.paper",
      }}
    >
      <Box
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 2,
        }}
      >
        <CloudUploadIcon sx={{ fontSize: 64, color: "primary.main", mb: 2 }} />

        <Typography variant="h6" gutterBottom>
          Upload Population Dataset
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          sx={{ mb: 2 }}
        >
          Drag and drop your CSV or Excel file here, or click to browse
        </Typography>

        {file ? (
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography variant="body2" noWrap sx={{ maxWidth: 200 }}>
              {file.name}
            </Typography>
            <IconButton size="small" onClick={clearFile}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        ) : (
          <Button component="label" variant="outlined" sx={{ mb: 2 }}>
            Browse Files
            <input
              type="file"
              hidden
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
            />
          </Button>
        )}

        {progress > 0 && (
          <Box sx={{ width: "100%", mt: 2 }}>
            <LinearProgress variant="determinate" value={progress} />
          </Box>
        )}

        <Stack sx={{ width: "100%", mt: 2 }} spacing={2}>
          {error && (
            <Alert severity="error" onClose={() => setError("")}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" onClose={() => setSuccess("")}>
              {success}
            </Alert>
          )}
        </Stack>

        <Button
          variant="contained"
          color="primary"
          onClick={handleUpload}
          disabled={!file || loading}
          sx={{ mt: 2 }}
        >
          {loading ? "Uploading..." : "Upload Dataset"}
        </Button>
      </Box>
    </Paper>
  );
}

export default DataUploader;
