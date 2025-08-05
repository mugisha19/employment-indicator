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
  AutoGraph as AutoGraphIcon,
  BarChart as BarChartIcon,
  Timeline as TimelineIcon,
  PieChart as PieChartIcon,
  ShowChart as ShowChartIcon,
  DataUsage as DataUsageIcon,
  TrendingUp,
  Analytics,
  Insights,
  Assessment,
  BubbleChart,
  DonutSmall,
} from "@mui/icons-material";
import VisualizationGenerator from "../components/visualizations/VisualizationGenerator";
import DatasetList from "../components/data/DatasetList";
import ChartsDisplay from "../components/visualizations/ChartsDisplay";

function Visualizations() {
  const [tabValue, setTabValue] = useState(0);
  const [selectedDataset, setSelectedDataset] = useState(null);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleDatasetSelect = (dataset) => {
    setSelectedDataset(dataset);
  };

  const themeColors = {
    primary: "#8B5CF6",
    secondary: "#A855F7",
    accent: "#C084FC",
    gradient1: "linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)",
    gradient2: "linear-gradient(135deg, #A855F7 0%, #C084FC 100%)",
    gradient3: "linear-gradient(135deg, #C084FC 0%, #DDD6FE 100%)",
  };

  const tabConfig = [
    {
      label: "Chart Generator",
      icon: <AutoGraphIcon sx={{ fontSize: 20, mr: 1 }} />,
      color: themeColors.primary,
      gradient: themeColors.gradient1,
      badge: "Create",
      description: "Generate custom visualizations",
      chipIcon: <BubbleChart sx={{ fontSize: 14 }} />,
    },
    {
      label: "Interactive Dashboard",
      icon: <Assessment sx={{ fontSize: 20, mr: 1 }} />,
      color: themeColors.secondary,
      gradient: themeColors.gradient2,
      badge: "Explore",
      description: "Interactive chart exploration",
      chipIcon: <DonutSmall sx={{ fontSize: 14 }} />,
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
              <ShowChartIcon sx={{ fontSize: 32 }} />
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
                Visualization Studio
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Chip
                  icon={<BarChartIcon sx={{ fontSize: 16 }} />}
                  label="Dynamic Charts"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.25)",
                    color: "white",
                    fontWeight: 600,
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Chip
                  icon={<TrendingUp sx={{ fontSize: 16 }} />}
                  label="Interactive Analytics"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.2)",
                    color: "white",
                    fontWeight: 600,
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Chip
                  icon={<Insights sx={{ fontSize: 16 }} />}
                  label="Data Storytelling"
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
            Transform your population data into compelling visual stories.
            Create stunning charts, interactive dashboards, and dynamic
            visualizations that reveal hidden patterns and insights.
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
        {/* Generate Visualizations Tab */}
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

              {/* Header for Generator Section */}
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
                    <AutoGraphIcon sx={{ fontSize: 24 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Chart Generation Workshop
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Create custom visualizations with advanced charting
                      capabilities
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <VisualizationGenerator />
            </Paper>
          </Box>
        </Fade>

        {/* Interactive Charts Tab */}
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
                      <DataUsageIcon sx={{ fontSize: 20 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Data Sources
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Select dataset for visualization
                      </Typography>
                    </Box>
                  </Box>
                  <DatasetList onSelect={handleDatasetSelect} />
                </Paper>
              </Grid>

              {/* Charts Display Panel */}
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
                    {/* Header for Charts Section */}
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
                                "linear-gradient(135deg, #EC4899 0%, #F472B6 100%)",
                              mr: 2,
                              width: 48,
                              height: 48,
                            }}
                          >
                            <Assessment sx={{ fontSize: 24 }} />
                          </Avatar>
                          <Box>
                            <Typography
                              variant="h5"
                              sx={{ fontWeight: 700, mb: 0.5 }}
                            >
                              Interactive Dashboard
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Explore your data through dynamic and interactive
                              visualizations
                            </Typography>
                          </Box>
                        </Box>

                        {selectedDataset && (
                          <Chip
                            label="Dataset Selected"
                            sx={{
                              background: tabConfig[1].gradient,
                              color: "white",
                              fontWeight: 600,
                            }}
                            icon={<Analytics sx={{ fontSize: 16 }} />}
                          />
                        )}
                      </Box>
                    </Box>

                    {/* Charts Display Content */}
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
                            background: tabConfig[1].gradient,
                          }}
                        >
                          <PieChartIcon sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Typography
                          variant="h6"
                          gutterBottom
                          sx={{ fontWeight: 600 }}
                        >
                          Select a Dataset to Visualize
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ maxWidth: 400 }}
                        >
                          Choose a dataset from the list to generate interactive
                          charts and explore your population data through
                          multiple visualization types.
                        </Typography>

                        {/* Chart Type Preview */}
                        <Box
                          sx={{
                            display: "flex",
                            gap: 2,
                            mt: 3,
                            flexWrap: "wrap",
                            justifyContent: "center",
                          }}
                        >
                          {[
                            { icon: <BarChartIcon />, label: "Bar Charts" },
                            { icon: <TimelineIcon />, label: "Time Series" },
                            { icon: <PieChartIcon />, label: "Pie Charts" },
                            { icon: <BubbleChart />, label: "Scatter Plots" },
                          ].map((type, index) => (
                            <Chip
                              key={index}
                              icon={type.icon}
                              label={type.label}
                              variant="outlined"
                              sx={{
                                borderColor: alpha(themeColors.secondary, 0.3),
                                color: themeColors.secondary,
                                "&:hover": {
                                  background: alpha(themeColors.secondary, 0.1),
                                },
                              }}
                            />
                          ))}
                        </Box>
                      </Box>
                    ) : (
                      <ChartsDisplay dataset={selectedDataset} />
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
      </Box>

      {/* Visualization Features Showcase */}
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
                  <AutoGraphIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Smart Chart Generation
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  AI-powered chart recommendations based on your data
                  characteristics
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
                  Real-time Interaction
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Dynamic filtering, zooming, and drill-down capabilities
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
                  <Insights sx={{ fontSize: 28 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Export & Share
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Export charts in multiple formats and share interactive
                  dashboards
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

export default Visualizations;
