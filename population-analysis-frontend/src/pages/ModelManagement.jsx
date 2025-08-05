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
  alpha,
  Fade,
  Slide,
  Badge,
} from "@mui/material";
import {
  ModelTraining as ModelTrainingIcon,
  Psychology as AIIcon,
  Analytics as AnalyticsIcon,
  Science as ScienceIcon,
  TrendingUp,
  AutoAwesome,
  Insights,
  SmartToy,
  Timeline,
  Settings,
} from "@mui/icons-material";
import ModelTrainer from "../components/models/ModelTrainer";
import ModelList from "../components/models/ModelList";
import ModelDetails from "../components/models/ModelDetails";
import PredictionForm from "../components/models/PredictionForm";

function ModelManagement() {
  const [tabValue, setTabValue] = useState(0);
  const [selectedModel, setSelectedModel] = useState(null);
  const [predictionModel, setPredictionModel] = useState(null);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleModelSelect = (model) => {
    setSelectedModel(model);
    setTabValue(1);
  };

  const handlePredictClick = (model) => {
    setPredictionModel(model);
    setTabValue(2);
  };

  const tabConfig = [
    {
      label: "Train Model",
      icon: <ScienceIcon sx={{ fontSize: 20, mr: 1 }} />,
      color: "#f093fb",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      badge: "Create",
      description: "Train new AI models",
      chipIcon: <AutoAwesome sx={{ fontSize: 14 }} />,
    },
    {
      label: "Model Analytics",
      icon: <AnalyticsIcon sx={{ fontSize: 20, mr: 1 }} />,
      color: "#4facfe",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      badge: "Analyze",
      description: "Evaluate model performance",
      chipIcon: <Timeline sx={{ fontSize: 14 }} />,
    },
    {
      label: "AI Predictions",
      icon: <SmartToy sx={{ fontSize: 20, mr: 1 }} />,
      color: "#43e97b",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      badge: "Predict",
      description: "Generate predictions",
      chipIcon: <Settings sx={{ fontSize: 14 }} />,
    },
  ];

  const StyledTab = ({ config, index, isActive }) => (
    <Tab
      label={
        <Box sx={{ display: "flex", alignItems: "center", py: 1.5 }}>
          <Badge
            badgeContent={config.chipIcon}
            sx={{
              "& .MuiBadge-badge": {
                background: config.gradient,
                color: "white",
                transform: "scale(0.8)",
                right: -8,
                top: -8,
              },
            }}
          >
            {config.icon}
          </Badge>
          <Box sx={{ textAlign: "left", ml: 1 }}>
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
              "& .MuiChip-icon": {
                color: "inherit",
              },
            }}
            icon={config.chipIcon}
          />
        </Box>
      }
      sx={{
        minHeight: 90,
        textTransform: "none",
        borderRadius: 3,
        mr: 1,
        mb: 1,
        transition: "all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
        background: isActive
          ? `linear-gradient(135deg, ${alpha(config.color, 0.15)} 0%, ${alpha(
              config.color,
              0.08
            )} 100%)`
          : "transparent",
        border: isActive
          ? `2px solid ${config.color}`
          : "2px solid transparent",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: config.gradient,
          opacity: isActive ? 0.1 : 0,
          transition: "opacity 0.3s ease",
        },
        "&:hover": {
          background: `linear-gradient(135deg, ${alpha(
            config.color,
            0.12
          )} 0%, ${alpha(config.color, 0.06)} 100%)`,
          transform: "translateY(-3px) scale(1.02)",
          boxShadow: `0 12px 30px ${alpha(config.color, 0.25)}`,
          "&::before": {
            opacity: 0.08,
          },
        },
      }}
    />
  );

  return (
    <Container maxWidth="xl">
      {/* Hero Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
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
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
            animation: "float 6s ease-in-out infinite",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -30,
            left: -30,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
            animation: "float 8s ease-in-out infinite reverse",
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
                animation: "pulse 3s ease-in-out infinite",
              }}
            >
              <AIIcon sx={{ fontSize: 32 }} />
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
                AI Model Laboratory
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Chip
                  icon={<ModelTrainingIcon sx={{ fontSize: 16 }} />}
                  label="Machine Learning"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.25)",
                    color: "white",
                    fontWeight: 600,
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Chip
                  icon={<TrendingUp sx={{ fontSize: 16 }} />}
                  label="Predictive Analytics"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.2)",
                    color: "white",
                    fontWeight: 600,
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Chip
                  icon={<Insights sx={{ fontSize: 16 }} />}
                  label="Deep Learning"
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
            Build, train, and deploy sophisticated machine learning models for
            population analysis. Leverage cutting-edge AI algorithms to uncover
            patterns and generate accurate predictions.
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
          position: "relative",
        }}
      >
        {/* Glowing border effect */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: tabConfig[tabValue].gradient,
            transition: "all 0.3s ease",
          }}
        />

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
        {/* Train Model Tab */}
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
              {/* Decorative elements */}
              <Box
                sx={{
                  position: "absolute",
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: alpha(tabConfig[0].color, 0.05),
                  zIndex: 0,
                }}
              />

              {/* Header for Training Section */}
              <Box sx={{ mb: 4, position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Avatar
                    sx={{
                      background: tabConfig[0].gradient,
                      mr: 2,
                      width: 48,
                      height: 48,
                    }}
                  >
                    <ScienceIcon sx={{ fontSize: 24 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                      AI Model Training Studio
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Configure and train sophisticated ML models with advanced
                      algorithms
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <ModelTrainer onTrainSuccess={handleModelSelect} />
            </Paper>
          </Box>
        </Fade>

        {/* Model Details Tab */}
        <Fade in={tabValue === 1} timeout={500}>
          <Box sx={{ display: tabValue === 1 ? "block" : "none" }}>
            <Grid container spacing={3}>
              {/* Model List Panel */}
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
                      <ModelTrainingIcon sx={{ fontSize: 20 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Model Registry
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Select model for analysis
                      </Typography>
                    </Box>
                  </Box>
                  <ModelList
                    onSelect={handleModelSelect}
                    onPredictClick={handlePredictClick}
                  />
                </Paper>
              </Grid>

              {/* Model Details Panel */}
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
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
                              Model Performance Analytics
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Comprehensive model evaluation and performance
                              metrics
                            </Typography>
                          </Box>
                        </Box>

                        {selectedModel && (
                          <Chip
                            label="Active Model"
                            sx={{
                              background: tabConfig[1].gradient,
                              color: "white",
                              fontWeight: 600,
                            }}
                          />
                        )}
                      </Box>
                    </Box>

                    {/* Model Details Content */}
                    {!selectedModel ? (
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
                            background: tabConfig[1].gradient,
                          }}
                        >
                          <AIIcon sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Typography
                          variant="h6"
                          gutterBottom
                          sx={{ fontWeight: 600 }}
                        >
                          Select a Model to Analyze
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ maxWidth: 400 }}
                        >
                          Choose a trained model from the registry to view
                          detailed performance metrics, accuracy scores, and
                          comprehensive evaluation results.
                        </Typography>
                      </Box>
                    ) : (
                      <ModelDetails model={selectedModel} />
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
                        background: alpha(tabConfig[1].color, 0.05),
                        zIndex: 0,
                      }}
                    />
                  </Paper>
                </Slide>
              </Grid>
            </Grid>
          </Box>
        </Fade>

        {/* Predictions Tab */}
        <Fade in={tabValue === 2} timeout={500}>
          <Box sx={{ display: tabValue === 2 ? "block" : "none" }}>
            <Grid container spacing={3}>
              {/* Model List Panel */}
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
                        background: tabConfig[2].gradient,
                        mr: 2,
                        width: 40,
                        height: 40,
                      }}
                    >
                      <SmartToy sx={{ fontSize: 20 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Prediction Models
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Select model for predictions
                      </Typography>
                    </Box>
                  </Box>
                  <ModelList
                    onSelect={setSelectedModel}
                    onPredictClick={setPredictionModel}
                  />
                </Paper>
              </Grid>

              {/* Predictions Panel */}
              <Grid item xs={12} lg={8}>
                <Slide direction="left" in={tabValue === 2} timeout={300}>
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
                    {/* Header for Predictions Section */}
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
                              background: tabConfig[2].gradient,
                              mr: 2,
                              width: 48,
                              height: 48,
                            }}
                          >
                            <SmartToy sx={{ fontSize: 24 }} />
                          </Avatar>
                          <Box>
                            <Typography
                              variant="h5"
                              sx={{ fontWeight: 700, mb: 0.5 }}
                            >
                              AI Prediction Engine
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Generate accurate predictions using trained
                              machine learning models
                            </Typography>
                          </Box>
                        </Box>

                        {(predictionModel || selectedModel) && (
                          <Chip
                            label="Ready to Predict"
                            sx={{
                              background: tabConfig[2].gradient,
                              color: "white",
                              fontWeight: 600,
                            }}
                            icon={<AutoAwesome sx={{ fontSize: 16 }} />}
                          />
                        )}
                      </Box>
                    </Box>

                    {/* Prediction Form Content */}
                    {!(predictionModel || selectedModel) ? (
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
                            background: tabConfig[2].gradient,
                          }}
                        >
                          <SmartToy sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Typography
                          variant="h6"
                          gutterBottom
                          sx={{ fontWeight: 600 }}
                        >
                          Select a Model for Predictions
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ maxWidth: 400 }}
                        >
                          Choose a trained model from the list to start
                          generating predictions. Configure input parameters and
                          get instant AI-powered insights.
                        </Typography>
                      </Box>
                    ) : (
                      <PredictionForm
                        model={predictionModel || selectedModel}
                      />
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
                        background: alpha(tabConfig[2].color, 0.05),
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

      {/* AI Features Showcase Footer */}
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
                    background: tabConfig[0].gradient,
                  }}
                >
                  <AutoAwesome sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  AutoML Training
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Automated hyperparameter tuning and model optimization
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
                    background: tabConfig[1].gradient,
                  }}
                >
                  <Timeline sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Real-time Metrics
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Live performance monitoring and accuracy tracking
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
                    background: tabConfig[2].gradient,
                  }}
                >
                  <Settings sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Precision Predictions
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  High-accuracy forecasting with confidence intervals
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

export default ModelManagement;
