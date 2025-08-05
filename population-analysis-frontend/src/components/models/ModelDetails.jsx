import React from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Divider,
  Chip,
  LinearProgress,
} from "@mui/material";
import ErrorMessage from "../common/ErrorMessage";

function ModelDetails({ model }) {
  if (!model) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Select a model to view details.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography variant="h6">{model.name}</Typography>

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
        />
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" color="text.secondary">
            Model Type
          </Typography>
          <Typography variant="body1">
            {model.type.charAt(0).toUpperCase() + model.type.slice(1)}
          </Typography>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" color="text.secondary">
            Dataset
          </Typography>
          <Typography variant="body1" noWrap>
            {model.dataset}
          </Typography>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" color="text.secondary">
            Created At
          </Typography>
          <Typography variant="body1">{model.created_at}</Typography>
        </Grid>

        {model.target && (
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body2" color="text.secondary">
              Target Variable
            </Typography>
            <Typography variant="body1">{model.target}</Typography>
          </Grid>
        )}
      </Grid>

      <Divider sx={{ mb: 3 }} />

      <Typography variant="subtitle1" gutterBottom>
        Model Performance
      </Typography>

      <Grid container spacing={2}>
        {model.metrics &&
          Object.entries(model.metrics).map(([key, value]) => (
            <Grid item xs={6} sm={4} md={3} key={key}>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  {key.toUpperCase()}
                </Typography>
                <Typography variant="h6" sx={{ mt: 1 }}>
                  {typeof value === "number" ? value.toFixed(4) : value}
                </Typography>
              </Paper>
            </Grid>
          ))}
      </Grid>

      {model.feature_importance &&
        Object.keys(model.feature_importance).length > 0 && (
          <>
            <Typography variant="subtitle1" sx={{ mt: 3, mb: 2 }}>
              Feature Importance
            </Typography>

            <Grid container spacing={2}>
              {Object.entries(model.feature_importance)
                .sort((a, b) => b[1] - a[1])
                .map(([feature, importance]) => (
                  <Grid item xs={12} key={feature}>
                    <Box
                      sx={{
                        mb: 1,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography
                        variant="body2"
                        noWrap
                        sx={{ maxWidth: "70%" }}
                        title={feature}
                      >
                        {feature}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {(importance * 100).toFixed(2)}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={importance * 100}
                      sx={{
                        height: 8,
                        borderRadius: 5,
                        bgcolor: "grey.200",
                        "& .MuiLinearProgress-bar": {
                          bgcolor:
                            model.type === "regression"
                              ? "primary.main"
                              : model.type === "classification"
                              ? "secondary.main"
                              : "info.main",
                        },
                      }}
                    />
                  </Grid>
                ))}
            </Grid>
          </>
        )}
    </Paper>
  );
}

export default ModelDetails;
