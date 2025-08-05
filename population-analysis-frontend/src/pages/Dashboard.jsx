import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  CircularProgress,
  Divider,
  Container,
  Paper,
  Chip,
  Avatar,
  useTheme,
  alpha,
} from "@mui/material";
import {
  Storage as StorageIcon,
  ModelTraining as ModelTrainingIcon,
  BarChart as BarChartIcon,
  Insights as InsightsIcon,
  TrendingUp,
  Analytics,
  Dashboard as DashboardIcon,
  Explore,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import dataService from "../services/dataService";
import modelService from "../services/modelService";

function Dashboard() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [stats, setStats] = useState({
    datasets: 0,
    models: 0,
    isLoading: true,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const datasetsResponse = await dataService.getDatasets();
        const modelsResponse = await modelService.getModels();

        setStats({
          datasets: (datasetsResponse.processed_files || []).length,
          models: modelsResponse.length || 0,
          isLoading: false,
        });
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        setStats((prev) => ({ ...prev, isLoading: false }));
      }
    };

    fetchStats();
  }, []);

  const dashboardItems = [
    {
      title: "Data Management",
      description:
        "Upload, process, and explore population datasets with advanced analytics",
      icon: <StorageIcon sx={{ fontSize: 32 }} />,
      stats: `${stats.datasets} Datasets`,
      color: "#667eea",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      path: "/data",
      badge: "Essential",
      secondaryIcon: <Analytics sx={{ fontSize: 20 }} />,
    },
    {
      title: "Model Training",
      description:
        "Train sophisticated ML models to analyze population trends and patterns",
      icon: <ModelTrainingIcon sx={{ fontSize: 32 }} />,
      stats: `${stats.models} Models`,
      color: "#f093fb",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      path: "/models",
      badge: "AI Powered",
      secondaryIcon: <TrendingUp sx={{ fontSize: 20 }} />,
    },
    {
      title: "Visualizations",
      description:
        "Create stunning interactive charts and insights from your data",
      icon: <BarChartIcon sx={{ fontSize: 32 }} />,
      stats: "Charts & Graphs",
      color: "#4facfe",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      path: "/visualizations",
      badge: "Interactive",
      secondaryIcon: <DashboardIcon sx={{ fontSize: 20 }} />,
    },
    {
      title: "Power BI Integration",
      description:
        "Seamlessly integrate with Power BI for enterprise-grade analytics",
      icon: <InsightsIcon sx={{ fontSize: 32 }} />,
      stats: "Dashboards",
      color: "#fa709a",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      path: "/powerbi",
      badge: "Enterprise",
      secondaryIcon: <Explore sx={{ fontSize: 20 }} />,
    },
  ];

  const StyledCard = ({ item, index }) => (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 4,
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-8px) scale(1.02)",
          boxShadow: `0 20px 40px ${alpha(item.color, 0.3)}`,
          "& .card-gradient": {
            opacity: 1,
          },
          "& .card-icon": {
            transform: "scale(1.1) rotate(5deg)",
          },
          "& .explore-btn": {
            transform: "translateX(0)",
            opacity: 1,
          },
        },
      }}
      onClick={() => navigate(item.path)}
    >
      {/* Background gradient overlay */}
      <Box
        className="card-gradient"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: item.gradient,
          opacity: 0.05,
          transition: "opacity 0.3s ease",
          zIndex: 0,
        }}
      />

      {/* Decorative elements */}
      <Box
        sx={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: alpha(item.color, 0.1),
          zIndex: 1,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -30,
          left: -30,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: alpha(item.color, 0.05),
          zIndex: 1,
        }}
      />

      <CardContent sx={{ flexGrow: 1, p: 3, position: "relative", zIndex: 2 }}>
        {/* Badge */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Chip
            label={item.badge}
            size="small"
            sx={{
              background: item.gradient,
              color: "white",
              fontWeight: 600,
              fontSize: "0.75rem",
              borderRadius: 2,
            }}
          />
          <Box sx={{ color: alpha(item.color, 0.6) }}>{item.secondaryIcon}</Box>
        </Box>

        {/* Main Icon */}
        <Box
          className="card-icon"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 80,
            height: 80,
            borderRadius: 3,
            background: item.gradient,
            color: "white",
            mb: 3,
            transition: "transform 0.3s ease",
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: 3,
              background: "rgba(255, 255, 255, 0.2)",
              opacity: 0,
              transition: "opacity 0.3s ease",
            },
            "&:hover::before": {
              opacity: 1,
            },
          }}
        >
          {item.icon}
        </Box>

        {/* Title */}
        <Typography
          variant="h6"
          component="div"
          sx={{
            fontWeight: 700,
            mb: 1,
            background: item.gradient,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            lineHeight: 1.3,
          }}
        >
          {item.title}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          {item.description}
        </Typography>

        {/* Divider with gradient */}
        <Box
          sx={{
            height: 2,
            background: item.gradient,
            borderRadius: 1,
            my: 2,
            opacity: 0.3,
          }}
        />

        {/* Stats */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: item.color,
            }}
          >
            {item.stats}
          </Typography>

          <Avatar
            sx={{
              width: 32,
              height: 32,
              background: alpha(item.color, 0.1),
              color: item.color,
            }}
          >
            <Typography variant="caption" fontWeight={700}>
              {index + 1}
            </Typography>
          </Avatar>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 3, pt: 0, position: "relative", zIndex: 2 }}>
        <Button
          className="explore-btn"
          fullWidth
          variant="contained"
          sx={{
            background: item.gradient,
            color: "white",
            fontWeight: 600,
            borderRadius: 2,
            py: 1.5,
            textTransform: "none",
            fontSize: "0.95rem",
            transform: "translateX(-10px)",
            opacity: 0.8,
            transition: "all 0.3s ease",
            "&:hover": {
              background: item.gradient,
              transform: "translateX(0)",
              opacity: 1,
              boxShadow: `0 8px 25px ${alpha(item.color, 0.4)}`,
            },
          }}
        >
          Explore Now
        </Button>
      </CardActions>
    </Card>
  );

  return (
    <Container maxWidth="xl">
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: 4,
          p: 4,
          mb: 4,
          color: "white",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
          },
        }}
      >
        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Avatar
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.2)",
                mr: 2,
                width: 56,
                height: 56,
              }}
            >
              <DashboardIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography
                variant="h3"
                gutterBottom
                sx={{
                  fontWeight: 800,
                  textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  mb: 0,
                }}
              >
                Population Analytics Hub
              </Typography>
              <Chip
                label="Advanced Analytics Platform"
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                  fontWeight: 600,
                }}
              />
            </Box>
          </Box>

          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              fontWeight: 400,
              maxWidth: 600,
              lineHeight: 1.6,
            }}
          >
            Harness the power of AI and machine learning to analyze population
            data, create stunning visualizations, and derive actionable insights
            for informed decision-making.
          </Typography>
        </Box>

        {/* Decorative circles */}
        <Box
          sx={{
            position: "absolute",
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -30,
            left: -30,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
          }}
        />
      </Box>

      {/* Loading State */}
      {stats.isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", my: 8 }}>
          <Paper
            elevation={0}
            sx={{
              p: 6,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              textAlign: "center",
            }}
          >
            <CircularProgress
              size={60}
              thickness={4}
              sx={{
                color: "#667eea",
                mb: 2,
              }}
            />
            <Typography variant="h6" color="text.secondary">
              Loading your analytics dashboard...
            </Typography>
          </Paper>
        </Box>
      ) : (
        /* Dashboard Cards */
        <Grid container spacing={4}>
          {dashboardItems.map((item, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <StyledCard item={item} index={index} />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Footer Stats */}
      {!stats.isLoading && (
        <Box sx={{ mt: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.6)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Platform Overview
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Your comprehensive analytics platform is ready. Explore each
                  module to unlock powerful insights from your population data.
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    justifyContent: { xs: "center", md: "flex-end" },
                  }}
                >
                  <Chip
                    label={`${stats.datasets} Datasets`}
                    variant="outlined"
                    sx={{ fontWeight: 600 }}
                  />
                  <Chip
                    label={`${stats.models} Models`}
                    variant="outlined"
                    sx={{ fontWeight: 600 }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Box>
      )}
    </Container>
  );
}

export default Dashboard;
