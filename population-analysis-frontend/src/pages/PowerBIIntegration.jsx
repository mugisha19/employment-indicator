import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Alert,
  Grid,
  Card,
  CardContent,
  TextField,
  CircularProgress,
  Divider,
  Container,
  Chip,
  Avatar,
  alpha,
  Fade,
  Zoom,
  IconButton,
} from "@mui/material";
import {
  CloudUpload as CloudUploadIcon,
  Dashboard as DashboardIcon,
  Analytics as AnalyticsIcon,
  Insights as InsightsIcon,
  Assessment as AssessmentIcon,
  Timeline as TimelineIcon,
  TrendingUp,
  Visibility,
  Close,
  CheckCircle,
  Error,
  Link as LinkIcon,
  Upload as UploadIcon,
} from "@mui/icons-material";
import visualizationService from "../services/visualizationService";

function PowerBIIntegration() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);
  const [embedUrl, setEmbedUrl] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.name.endsWith(".pbix")) {
      setFile(selectedFile);
      setError("");
    } else {
      setError("Please select a valid Power BI (.pbix) file");
      setFile(null);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragOver(false);

    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.endsWith(".pbix")) {
      setFile(droppedFile);
      setError("");
    } else {
      setError("Please select a valid Power BI (.pbix) file");
      setFile(null);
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
    } catch (err) {
      setError(err.response?.data?.error || "Failed to upload Power BI file");
    } finally {
      setLoading(false);
    }
  };

  const handleEmbedUrlChange = (event) => {
    setEmbedUrl(event.target.value);
  };

  const themeColors = {
    primary: "#ff6b35",
    secondary: "#ff9f43",
    accent: "#ffa726",
    gradient1: "linear-gradient(135deg, #ff6b35 0%, #ff9f43 100%)",
    gradient2: "linear-gradient(135deg, #ff9f43 0%, #ffa726 100%)",
    gradient3: "linear-gradient(135deg, #ffa726 0%, #ffb74d 100%)",
  };

  return (
    <Container maxWidth="xl">
      {/* Hero Header */}
      <Box
        sx={{
          background: themeColors.gradient1,
          borderRadius: 4,
          p: 4,
          mb: 4,
          color: "white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated background elements */}
        <Box
          sx={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 240,
            height: 240,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -40,
            left: -40,
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
            animation: "float 10s ease-in-out infinite reverse",
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <Avatar
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.2)",
                mr: 3,
                width: 64,
                height: 64,
                animation: "pulse 4s ease-in-out infinite",
              }}
            >
              <DashboardIcon sx={{ fontSize: 32 }} />
            </Avatar>
            <Box>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  mb: 1,
                }}
              >
                Power BI Integration Hub
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Chip
                  icon={<AnalyticsIcon sx={{ fontSize: 16 }} />}
                  label="Business Intelligence"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.25)",
                    color: "white",
                    fontWeight: 600,
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Chip
                  icon={<TrendingUp sx={{ fontSize: 16 }} />}
                  label="Interactive Dashboards"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.2)",
                    color: "white",
                    fontWeight: 600,
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Chip
                  icon={<InsightsIcon sx={{ fontSize: 16 }} />}
                  label="Data Visualization"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.15)",
                    color: "white",
                    fontWeight: 600,
                    backdropFilter: "blur(10px)",
                  }}
                />
              </Box>
            </Box>
          </Box>

          <Typography
            variant="h6"
            sx={{
              opacity: 0.95,
              fontWeight: 400,
              maxWidth: 700,
              lineHeight: 1.6,
            }}
          >
            Transform your population data into powerful interactive dashboards.
            Upload Power BI reports or embed existing dashboards for
            comprehensive business intelligence.
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={4}>
        {/* Upload Section */}
        <Grid item xs={12} lg={6}>
          <Zoom in timeout={500}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                p: 4,
                height: "100%",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Decorative element */}
              <Box
                sx={{
                  position: "absolute",
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: alpha(themeColors.primary, 0.05),
                  zIndex: 0,
                }}
              />

              {/* Header */}
              <Box sx={{ mb: 4, position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Avatar
                    sx={{
                      background: themeColors.gradient1,
                      mr: 2,
                      width: 48,
                      height: 48,
                    }}
                  >
                    <UploadIcon sx={{ fontSize: 24 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Upload Power BI Report
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Upload .pbix files for seamless integration
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Upload Area */}
              <Paper
                elevation={0}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: isDragOver
                    ? `2px solid ${themeColors.primary}`
                    : "2px dashed rgba(0,0,0,0.1)",
                  background: isDragOver
                    ? alpha(themeColors.primary, 0.05)
                    : "rgba(255,255,255,0.5)",
                  textAlign: "center",
                  mb: 3,
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  "&:hover": {
                    borderColor: themeColors.primary,
                    background: alpha(themeColors.primary, 0.02),
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    mx: "auto",
                    mb: 2,
                    background: file
                      ? themeColors.gradient1
                      : alpha(themeColors.primary, 0.1),
                    color: file ? "white" : themeColors.primary,
                    transition: "all 0.3s ease",
                  }}
                >
                  {file ? (
                    <CheckCircle sx={{ fontSize: 32 }} />
                  ) : (
                    <CloudUploadIcon sx={{ fontSize: 32 }} />
                  )}
                </Avatar>

                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    fontWeight: 600,
                    color: file ? themeColors.primary : "text.primary",
                  }}
                >
                  {file ? file.name : "Drag & Drop or Browse Files"}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3 }}
                >
                  {file
                    ? "File ready for upload"
                    : "Supported format: .pbix files up to 100MB"}
                </Typography>

                <Button
                  component="label"
                  variant={file ? "outlined" : "contained"}
                  sx={{
                    background: !file ? themeColors.gradient1 : "transparent",
                    color: file ? themeColors.primary : "white",
                    fontWeight: 600,
                    borderColor: file ? themeColors.primary : "transparent",
                    "&:hover": {
                      background: !file
                        ? themeColors.gradient2
                        : alpha(themeColors.primary, 0.1),
                    },
                  }}
                >
                  {file ? "Change File" : "Browse Files"}
                  <input
                    type="file"
                    hidden
                    accept=".pbix"
                    onChange={handleFileChange}
                  />
                </Button>
              </Paper>

              {/* Alerts */}
              <Fade in={!!error}>
                <Box sx={{ mb: 3 }}>
                  {error && (
                    <Alert
                      severity="error"
                      sx={{
                        borderRadius: 2,
                        "& .MuiAlert-icon": {
                          color: "#d32f2f",
                        },
                      }}
                      action={
                        <IconButton
                          aria-label="close"
                          color="inherit"
                          size="small"
                          onClick={() => setError("")}
                        >
                          <Close fontSize="inherit" />
                        </IconButton>
                      }
                    >
                      {error}
                    </Alert>
                  )}
                </Box>
              </Fade>

              <Fade in={!!success}>
                <Box sx={{ mb: 3 }}>
                  {success && (
                    <Alert
                      severity="success"
                      sx={{
                        borderRadius: 2,
                        "& .MuiAlert-icon": {
                          color: "#2e7d32",
                        },
                      }}
                      action={
                        <IconButton
                          aria-label="close"
                          color="inherit"
                          size="small"
                          onClick={() => setSuccess(null)}
                        >
                          <Close fontSize="inherit" />
                        </IconButton>
                      }
                    >
                      Power BI file "{success.filename}" uploaded successfully!
                    </Alert>
                  )}
                </Box>
              </Fade>

              {/* Upload Button */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={
                    loading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <CloudUploadIcon />
                    )
                  }
                  onClick={handleUpload}
                  disabled={loading || !file}
                  sx={{
                    background: themeColors.gradient1,
                    fontWeight: 600,
                    px: 4,
                    py: 1.5,
                    borderRadius: 2,
                    "&:hover": {
                      background: themeColors.gradient2,
                      transform: "translateY(-2px)",
                      boxShadow: `0 8px 25px ${alpha(
                        themeColors.primary,
                        0.3
                      )}`,
                    },
                    "&:disabled": {
                      background: alpha(themeColors.primary, 0.3),
                    },
                  }}
                >
                  {loading ? "Uploading..." : "Upload Report"}
                </Button>
              </Box>
            </Paper>
          </Zoom>
        </Grid>

        {/* Embed Section */}
        <Grid item xs={12} lg={6}>
          <Zoom in timeout={700}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                p: 4,
                height: "100%",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Decorative element */}
              <Box
                sx={{
                  position: "absolute",
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: alpha(themeColors.secondary, 0.05),
                  zIndex: 0,
                }}
              />

              {/* Header */}
              <Box sx={{ mb: 4, position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Avatar
                    sx={{
                      background: themeColors.gradient2,
                      mr: 2,
                      width: 48,
                      height: 48,
                    }}
                  >
                    <LinkIcon sx={{ fontSize: 24 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Embed Power BI Dashboard
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Integrate existing Power BI reports via URL
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* URL Input */}
              <TextField
                fullWidth
                label="Power BI Embed URL"
                variant="outlined"
                value={embedUrl}
                onChange={handleEmbedUrlChange}
                placeholder="https://app.powerbi.com/view?r=..."
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": {
                      borderColor: themeColors.primary,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: themeColors.primary,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: themeColors.primary,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <Avatar
                      sx={{
                        width: 24,
                        height: 24,
                        mr: 1,
                        background: embedUrl
                          ? themeColors.gradient2
                          : alpha(themeColors.secondary, 0.1),
                        color: embedUrl ? "white" : themeColors.secondary,
                      }}
                    >
                      <LinkIcon sx={{ fontSize: 14 }} />
                    </Avatar>
                  ),
                }}
              />

              {/* Preview */}
              {embedUrl && (
                <Fade in timeout={500}>
                  <Box sx={{ position: "relative", zIndex: 1 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 2,
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Dashboard Preview
                      </Typography>
                      <Chip
                        icon={<Visibility sx={{ fontSize: 16 }} />}
                        label="Live Dashboard"
                        sx={{
                          background: themeColors.gradient2,
                          color: "white",
                          fontWeight: 600,
                        }}
                      />
                    </Box>

                    <Paper
                      elevation={0}
                      sx={{
                        borderRadius: 3,
                        overflow: "hidden",
                        border: `2px solid ${alpha(
                          themeColors.secondary,
                          0.2
                        )}`,
                        background: "white",
                      }}
                    >
                      <Box
                        sx={{
                          width: "100%",
                          height: 400,
                          position: "relative",
                        }}
                      >
                        <iframe
                          title="Power BI Embedded Report"
                          width="100%"
                          height="100%"
                          src={embedUrl}
                          frameBorder="0"
                          allowFullScreen
                          style={{ borderRadius: "inherit" }}
                        />

                        {/* Loading overlay */}
                        <Box
                          sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: alpha("white", 0.9),
                            zIndex: 1,
                            animation: "fadeOut 2s ease-out 1s forwards",
                            "@keyframes fadeOut": {
                              to: { opacity: 0, visibility: "hidden" },
                            },
                          }}
                        >
                          <Box sx={{ textAlign: "center" }}>
                            <CircularProgress
                              sx={{ color: themeColors.secondary, mb: 2 }}
                              size={40}
                            />
                            <Typography variant="body2" color="text.secondary">
                              Loading Power BI Dashboard...
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Paper>
                  </Box>
                </Fade>
              )}

              {!embedUrl && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 300,
                    textAlign: "center",
                    opacity: 0.7,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      mb: 3,
                      background: themeColors.gradient2,
                    }}
                  >
                    <DashboardIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ fontWeight: 600 }}
                  >
                    Enter Power BI URL to Preview
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ maxWidth: 400 }}
                  >
                    Paste your Power BI embed URL above to preview and integrate
                    your dashboard directly into this platform.
                  </Typography>
                </Box>
              )}
            </Paper>
          </Zoom>
        </Grid>
      </Grid>

      {/* Features Showcase */}
      <Box sx={{ mt: 6 }}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            background: "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            p: 4,
          }}
        >
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                    background: themeColors.gradient1,
                  }}
                >
                  <AssessmentIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Interactive Reports
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Create dynamic, interactive dashboards with real-time data
                  integration
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                    background: themeColors.gradient2,
                  }}
                >
                  <TimelineIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Real-time Analytics
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Live data connections and automatic refresh capabilities
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                    background: themeColors.gradient3,
                  }}
                >
                  <InsightsIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Advanced Insights
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  AI-powered analytics and automated insight generation
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
    </Container>
  );
}

export default PowerBIIntegration;
