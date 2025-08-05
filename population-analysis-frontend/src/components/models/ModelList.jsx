import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  Divider,
  Skeleton,
} from "@mui/material";
import AssessmentIcon from "@mui/icons-material/Assessment";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import InfoIcon from "@mui/icons-material/Info";
import modelService from "../../services/modelService";
import ErrorMessage from "../common/ErrorMessage";

function ModelList({ onSelect, onPredictClick }) {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const modelData = await modelService.getModels();
        setModels(modelData);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch models. Please try again later.");
        setLoading(false);
      }
    };

    fetchModels();
  }, []);

  const getModelTypeChip = (type) => {
    let color;
    switch (type) {
      case "regression":
        color = "primary";
        break;
      case "classification":
        color = "secondary";
        break;
      case "clustering":
        color = "info";
        break;
      default:
        color = "default";
    }

    return (
      <Chip
        label={type.charAt(0).toUpperCase() + type.slice(1)}
        size="small"
        color={color}
        sx={{ mr: 1 }}
      />
    );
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

  if (models.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: "center", mt: 2 }}>
        <Typography variant="body1" color="text.secondary">
          No models available. Train a model to get started.
        </Typography>
      </Paper>
    );
  }

  return (
    <List sx={{ mt: 2 }}>
      {models.map((model, index) => (
        <Paper key={model.name} sx={{ mb: 2, overflow: "hidden" }}>
          <ListItem
            button
            onClick={() => onSelect && onSelect(model)}
            sx={{
              borderLeft: "4px solid",
              borderColor:
                model.type === "regression"
                  ? "primary.main"
                  : model.type === "classification"
                  ? "secondary.main"
                  : "info.main",
            }}
          >
            <ListItemText
              primary={
                <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                  {model.name}
                </Typography>
              }
              secondary={
                <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
                  {getModelTypeChip(model.type)}

                  <Typography variant="body2" color="text.secondary">
                    Dataset: {model.dataset}
                  </Typography>
                </Box>
              }
            />
            <ListItemSecondaryAction>
              <IconButton
                edge="end"
                aria-label="info"
                onClick={() => onSelect && onSelect(model)}
                sx={{ color: "info.main" }}
              >
                <InfoIcon />
              </IconButton>
              <IconButton
                edge="end"
                aria-label="predict"
                onClick={() => onPredictClick && onPredictClick(model)}
                sx={{ color: "success.main" }}
              >
                <PlayArrowIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        </Paper>
      ))}
    </List>
  );
}

export default ModelList;
