import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Divider,
  TextField,
  IconButton,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import visualizationService from "../../services/visualizationService";
import { isValidPowerBIFile } from "../../utils/validators";

function PowerBIUploader({ onSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);
  const [embedUrl, setEmbedUrl] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (isValidPowerBIFile(selectedFile)) {
      setFile(selectedFile);
      setError("");
    } else {
      setError("Please select a valid Power BI (.pbix) file");
      setFile(null);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile && isValidPowerBIFile(droppedFile)) {
      setFile(droppedFile);
      setError("");
    } else {
      setError("Please drop a valid Power BI (.pbix) file");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a Power BI file");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(null);

    try {
      const response = await visualizationService.uploadPowerBI(file);
      setSuccess(response);

      if (onSuccess) {
        onSuccess(response);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Failed to upload Power BI file");
    } finally {
      setLoading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setError("");
    setSuccess(null);
  };

  const handleEmbedUrlChange = (e) => {
    setEmbedUrl(e.target.value);
  };

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 2,
          border: "1px dashed",
          borderColor: "grey.300",
          bgcolor: "background.paper",
          mb: 3,
        }}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 2,
          }}
        >
          <CloudUploadIcon
            sx={{ fontSize: 48, color: "primary.main", mb: 2 }}
          />

          <Typography variant="h6" gutterBottom>
            Upload Power BI Report
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            align="center"
            sx={{ mb: 2 }}
          >
            Drag and drop your .pbix file here, or click to browse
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
                accept=".pbix"
                onChange={handleFileChange}
              />
            </Button>
          )}

          {error && (
            <Alert
              severity="error"
              onClose={() => setError("")}
              sx={{ mb: 2, width: "100%" }}
            >
              {error}
            </Alert>
          )}

          {success && (
            <Alert
              severity="success"
              onClose={() => setSuccess(null)}
              sx={{ mb: 2, width: "100%" }}
            >
              Power BI file "{success.filename}" uploaded successfully!
            </Alert>
          )}

          <Button
            variant="contained"
            color="primary"
            startIcon={
              loading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <CloudUploadIcon />
              )
            }
            onClick={handleUpload}
            disabled={loading || !file}
          >
            {loading ? "Uploading..." : "Upload Report"}
          </Button>
        </Box>
      </Paper>

      <Divider sx={{ my: 3 }} />

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Embed Existing Power BI Dashboard
        </Typography>

        <TextField
          fullWidth
          label="Power BI Embed URL"
          variant="outlined"
          value={embedUrl}
          onChange={handleEmbedUrlChange}
          placeholder="https://app.powerbi.com/view?r=..."
          sx={{ mb: 3 }}
        />

        {embedUrl && (
          <Box
            sx={{
              width: "100%",
              height: 400,
              border: "1px solid",
              borderColor: "grey.300",
              borderRadius: 1,
            }}
          >
            <iframe
              title="Power BI Embedded Report"
              width="100%"
              height="100%"
              src={embedUrl}
              frameBorder="0"
              allowFullScreen
            />
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default PowerBIUploader;
