import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Tabs,
  Tab,
  Container,
  Paper,
  Chip,
  Avatar,
  useTheme,
  alpha,
  Fade,
  Slide,
} from "@mui/material";
import {
  CloudUpload as UploadIcon,
  Dataset as DatasetIcon,
  Analytics as AnalyticsIcon,
  Storage as StorageIcon,
  TrendingUp,
  Insights,
} from "@mui/icons-material";
import DataUploader from "../components/data/DataUploader";
import DatasetList from "../components/data/DatasetList";
import DatasetDetails from "../components/data/DatasetDetails";

function DataManagement() {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [selectedDataset, setSelectedDataset] = useState(null);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleDatasetSelect = (dataset) => {
    setSelectedDataset(dataset);
    setTabValue(1);
  };

  const handleUploadSuccess = (data) => {
    setSelectedDataset(data.processed_file);
    setTabValue(1);
  };

  const tabConfig = [
    {
      label: "Upload Dataset",
      icon: <UploadIcon sx={{ fontSize: 20, mr: 1 }} />,
      color: "#667eea",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      badge: "Create",
      description: "Upload new population datasets",
    },
    {
      label: "Explore Datasets",
      icon: <DatasetIcon sx={{ fontSize: 20, mr: 1 }} />,
      color: "#4facfe",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      badge: "Analyze",
      description: "Browse and analyze existing data",
    },
  ];

  const StyledTab = ({ config, index, isActive }) => (
    <Tab
      label={
        <Box sx={{ display: "flex", alignItems: "center", py: 1 }}>
          {config.icon}
          <Box sx={{ textAlign: "left" }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: 600, textTransform: "none" }}
            >
              {config.label}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                opacity: 0.8,
                textTransform: "none",
                display: { xs: "none", sm: "block" },
              }}
            >
              {config.description}
            </Typography>
          </Box>
          <Chip
            label={config.badge}
            size="small"
            sx={{
              ml: 2,
              background: isActive ? config.gradient : alpha(config.color, 0.1),
              color: isActive ? "white" : config.color,
              fontWeight: 600,
              fontSize: "0.7rem",
            }}
          />
        </Box>
      }
      sx={{
        minHeight: 80,
        textTransform: "none",
        borderRadius: 3,
        mr: 1,
        mb: 1,
        transition: "all 0.3s ease",
        background: isActive
          ? `linear-gradient(135deg, ${alpha(config.color, 0.1)} 0%, ${alpha(
              config.color,
              0.05
            )} 100%)`
          : "transparent",
        border: isActive
          ? `2px solid ${config.color}`
          : "2px solid transparent",
        "&:hover": {
          background: `linear-gradient(135deg, ${alpha(
            config.color,
            0.1
          )} 0%, ${alpha(config.color, 0.05)} 100%)`,
          transform: "translateY(-2px)",
        },
      }}
    />
  );

  return (
    <Container maxWidth="xl">
      {/* Hero Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: 4,
          p: 4,
          mb: 4,
          color: "white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative elements */}
        <Box
          sx={{
            position: "absolute",
            top: -30,
            right: -30,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -20,
            left: -20,
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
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
              }}
            >
              <StorageIcon sx={{ fontSize: 32 }} />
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
                Data Management Hub
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Chip
                  icon={<AnalyticsIcon sx={{ fontSize: 16 }} />}
                  label="Advanced Processing"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.2)",
                    color: "white",
                    fontWeight: 600,
                  }}
                />
                <Chip
                  icon={<TrendingUp sx={{ fontSize: 16 }} />}
                  label="Real-time Analytics"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.15)",
                    color: "white",
                    fontWeight: 600,
                  }}
                />
                <Chip
                  icon={<Insights sx={{ fontSize: 16 }} />}
                  label="AI-Powered Insights"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.1)",
                    color: "white",
                    fontWeight: 600,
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
            Upload, process, and manage your population datasets with our
            advanced analytics platform. Transform raw data into actionable
            insights with intelligent processing and visualization tools.
          </Typography>
        </Box>
      </Box>

      {/* Enhanced Tabs */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          mb: 4,
          overflow: "hidden",
        }}
      >
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          sx={{
            "& .MuiTabs-indicator": {
              display: "none",
            },
            p: 2,
          }}
        >
          {tabConfig.map((config, index) => (
            <StyledTab
              key={index}
              config={config}
              index={index}
              isActive={tabValue === index}
            />
          ))}
        </Tabs>
      </Paper>

      {/* Tab Content with Animations */}
      <Box sx={{ minHeight: 600 }}>
        {/* Upload Tab */}
        <Fade in={tabValue === 0} timeout={500}>
          <Box sx={{ display: tabValue === 0 ? "block" : "none" }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                p: 4,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Header for Upload Section */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Avatar
                    sx={{
                      background: tabConfig[0].gradient,
                      mr: 2,
                      width: 48,
                      height: 48,
                    }}
                  >
                    <UploadIcon sx={{ fontSize: 24 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Upload New Dataset
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Support for CSV, Excel, and JSON formats with intelligent
                      data validation
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <DataUploader onUploadSuccess={handleUploadSuccess} />
            </Paper>
          </Box>
        </Fade>

        {/* Explore Tab */}
        <Fade in={tabValue === 1} timeout={500}>
          <Box sx={{ display: tabValue === 1 ? "block" : "none" }}>
            <Grid container spacing={3}>
              {/* Dataset List Panel */}
              <Grid item xs={12} lg={4}>
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 4,
                    background: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    p: 3,
                    height: "fit-content",
                    position: "sticky",
                    top: 20,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <Avatar
                      sx={{
                        background: tabConfig[1].gradient,
                        mr: 2,
                        width: 40,
                        height: 40,
                      }}
                    >
                      <DatasetIcon sx={{ fontSize: 20 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Available Datasets
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Click to explore details
                      </Typography>
                    </Box>
                  </Box>
                  <DatasetList onSelect={handleDatasetSelect} />
                </Paper>
              </Grid>

              {/* Dataset Details Panel */}
              <Grid item xs={12} lg={8}>
                <Slide direction="left" in={tabValue === 1} timeout={300}>
                  <Paper
                    elevation={0}
                    sx={{
                      borderRadius: 4,
                      background: "rgba(255, 255, 255, 0.9)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      p: 4,
                      minHeight: 500,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Header for Details Section */}
                    <Box sx={{ mb: 4 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 2,
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Avatar
                            sx={{
                              background:
                                "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                              mr: 2,
                              width: 48,
                              height: 48,
                            }}
                          >
                            <AnalyticsIcon sx={{ fontSize: 24 }} />
                          </Avatar>
                          <Box>
                            <Typography
                              variant="h5"
                              sx={{ fontWeight: 700, mb: 0.5 }}
                            >
                              Dataset Analytics
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Comprehensive insights and data exploration tools
                            </Typography>
                          </Box>
                        </Box>

                        {selectedDataset && (
                          <Chip
                            label="Active Dataset"
                            sx={{
                              background:
                                "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                              color: "white",
                              fontWeight: 600,
                            }}
                          />
                        )}
                      </Box>
                    </Box>

                    {/* Dataset Details Content */}
                    {!selectedDataset ? (
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          minHeight: 300,
                          textAlign: "center",
                          opacity: 0.7,
                        }}
                      >
                        <Avatar
                          sx={{
                            width: 80,
                            height: 80,
                            mb: 3,
                            background:
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          }}
                        >
                          <DatasetIcon sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Typography
                          variant="h6"
                          gutterBottom
                          sx={{ fontWeight: 600 }}
                        >
                          Select a Dataset to Explore
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ maxWidth: 400 }}
                        >
                          Choose a dataset from the list on the left to view
                          detailed analytics, statistics, and exploration tools
                          for your population data.
                        </Typography>
                      </Box>
                    ) : (
                      <DatasetDetails datasetName={selectedDataset} />
                    )}

                    {/* Decorative background elements */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: -40,
                        right: -40,
                        width: 120,
                        height: 120,
                        borderRadius: "50%",
                        background: alpha("#4facfe", 0.05),
                        zIndex: 0,
                      }}
                    />
                  </Paper>
                </Slide>
              </Grid>
            </Grid>
          </Box>
        </Fade>
      </Box>

      {/* Footer Info */}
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
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <UploadIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Smart Upload
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Intelligent file validation and automatic data type detection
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
                    background:
                      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                  }}
                >
                  <AnalyticsIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Real-time Processing
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Instant data processing and statistical analysis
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
                    background:
                      "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                  }}
                >
                  <Insights sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  AI Insights
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Machine learning powered data insights and recommendations
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Container>
  );
}

export default DataManagement;
