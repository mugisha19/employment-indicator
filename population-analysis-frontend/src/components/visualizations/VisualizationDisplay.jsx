import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  CardActions,
  Chip,
} from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import visualizationService from "../../services/visualizationService";

function VisualizationDisplay({ visualization }) {
  const getTitle = () => {
    switch (visualization.type) {
      case "histogram":
        return `Histogram of ${visualization.column}`;
      case "scatter":
        return `Scatter Plot: ${visualization.x_column} vs ${visualization.y_column}`;
      case "boxplot":
        return `Box Plot of ${visualization.column}`;
      case "correlation":
        return "Correlation Heatmap";
      default:
        return "Visualization";
    }
  };

  const handleDownload = () => {
    const downloadUrl = visualizationService.getDownloadUrl(
      visualization.file_path
    );
    window.open(downloadUrl, "_blank");
  };

  return (
    <Card
      elevation={2}
      className="card-hover"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Typography variant="h6" gutterBottom>
            {getTitle()}
          </Typography>
          <Chip
            label={visualization.type}
            size="small"
            color={
              visualization.type === "histogram"
                ? "primary"
                : visualization.type === "scatter"
                ? "secondary"
                : visualization.type === "boxplot"
                ? "info"
                : "warning"
            }
          />
        </Box>

        <Box
          className="visualization-container"
          sx={{
            mt: 2,
            textAlign: "center",
            maxHeight: 600,
            overflow: "hidden",
          }}
        >
          <img
            src={`data:image/png;base64,${visualization.base64}`}
            alt={getTitle()}
            style={{ maxWidth: "100%", maxHeight: "100%" }}
          />
        </Box>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          startIcon={<FileDownloadIcon />}
          onClick={handleDownload}
          size="small"
          variant="outlined"
          fullWidth
        >
          Download
        </Button>
      </CardActions>
    </Card>
  );
}

export default VisualizationDisplay;
