import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Tooltip,
  Toolbar,
  Typography,
  Avatar,
  Chip,
  alpha,
  useTheme,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Storage as StorageIcon,
  ModelTraining as ModelTrainingIcon,
  BarChart as BarChartIcon,
  IntegrationInstructions as IntegrationInstructionsIcon,
  TrendingUp,
  Science,
  Analytics,
  Insights,
  Assessment,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 280;

function Sidebar({ open }) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  const menuItems = [
    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      path: "/",
      color: "#667eea",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      badge: "Home",
      description: "Overview & Analytics",
    },
    {
      text: "Data Management",
      icon: <StorageIcon />,
      path: "/data",
      color: "#4facfe",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      badge: "Data",
      description: "Upload & Process",
    },
    {
      text: "Model Training",
      icon: <ModelTrainingIcon />,
      path: "/models",
      color: "#f093fb",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      badge: "AI",
      description: "Machine Learning",
    },
    {
      text: "Visualizations",
      icon: <BarChartIcon />,
      path: "/visualizations",
      color: "#8B5CF6",
      gradient: "linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)",
      badge: "Charts",
      description: "Data Visualization",
    },
    {
      text: "Power BI Integration",
      icon: <IntegrationInstructionsIcon />,
      path: "/powerbi",
      color: "#ff6b35",
      gradient: "linear-gradient(135deg, #ff6b35 0%, #ff9f43 100%)",
      badge: "BI",
      description: "Business Intelligence",
    },
  ];

  const StyledListItem = ({ item }) => {
    const isActive = location.pathname === item.path;

    return (
      <ListItem
        button
        onClick={() => navigate(item.path)}
        sx={{
          mb: 1,
          mx: 2,
          borderRadius: 3,
          position: "relative",
          overflow: "hidden",
          background: isActive
            ? `linear-gradient(135deg, ${alpha(item.color, 0.15)} 0%, ${alpha(
                item.color,
                0.08
              )} 100%)`
            : "transparent",
          border: isActive
            ? `2px solid ${item.color}`
            : "2px solid transparent",
          transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: item.gradient,
            opacity: isActive ? 0.1 : 0,
            transition: "opacity 0.3s ease",
          },
          "&:hover": {
            background: `linear-gradient(135deg, ${alpha(
              item.color,
              0.12
            )} 0%, ${alpha(item.color, 0.06)} 100%)`,
            transform: "translateX(8px) scale(1.02)",
            boxShadow: `0 8px 25px ${alpha(item.color, 0.3)}`,
            "&::before": {
              opacity: 0.08,
            },
          },
        }}
      >
        {/* Glowing edge indicator */}
        {isActive && (
          <Box
            sx={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 4,
              height: "70%",
              background: item.gradient,
              borderRadius: "0 4px 4px 0",
              boxShadow: `0 0 10px ${item.color}`,
            }}
          />
        )}

        <ListItemIcon
          sx={{
            minWidth: 48,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Avatar
            sx={{
              width: 40,
              height: 40,
              background: isActive ? item.gradient : alpha(item.color, 0.1),
              color: isActive ? "white" : item.color,
              transition: "all 0.3s ease",
              boxShadow: isActive
                ? `0 4px 15px ${alpha(item.color, 0.4)}`
                : "none",
            }}
          >
            {item.icon}
          </Avatar>
        </ListItemIcon>

        <ListItemText
          sx={{
            position: "relative",
            zIndex: 1,
            ml: 1,
          }}
          primary={
            <Box>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? item.color : "text.primary",
                  transition: "all 0.3s ease",
                }}
              >
                {item.text}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: isActive ? alpha(item.color, 0.8) : "text.secondary",
                  transition: "all 0.3s ease",
                  display: "block",
                  lineHeight: 1.2,
                }}
              >
                {item.description}
              </Typography>
            </Box>
          }
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Chip
            label={item.badge}
            size="small"
            sx={{
              background: isActive ? item.gradient : alpha(item.color, 0.1),
              color: isActive ? "white" : item.color,
              fontWeight: 600,
              fontSize: "0.7rem",
              height: 20,
              "& .MuiChip-label": {
                px: 1,
              },
            }}
          />
        </Box>
      </ListItem>
    );
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)",
          backdropFilter: "blur(20px)",
          borderRight: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "8px 0 32px rgba(0, 0, 0, 0.08)",
          transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
          transform: open ? "translateX(0)" : `translateX(-${drawerWidth}px)`,
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "linear-gradient(45deg, rgba(102, 126, 234, 0.02) 0%, rgba(159, 122, 234, 0.02) 50%, rgba(244, 114, 182, 0.02) 100%)",
            zIndex: 0,
          },
        },
      }}
    >
      <Toolbar />

      {/* Header Section */}
      <Box
        sx={{
          p: 3,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: 3,
            p: 3,
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative elements */}
          <Box
            sx={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.1)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: -15,
              left: -15,
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.05)",
            }}
          />

          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  mr: 1.5,
                }}
              >
                <Analytics sx={{ fontSize: 18 }} />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Analytics Hub
              </Typography>
            </Box>

            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              Population Data Intelligence Platform
            </Typography>

            <Box sx={{ display: "flex", gap: 0.5, mt: 1.5 }}>
              <Chip
                icon={<TrendingUp sx={{ fontSize: 12 }} />}
                label="Live"
                size="small"
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                  height: 20,
                  fontSize: "0.65rem",
                  "& .MuiChip-icon": {
                    color: "inherit",
                  },
                }}
              />
              <Chip
                icon={<Science sx={{ fontSize: 12 }} />}
                label="AI-Powered"
                size="small"
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.15)",
                  color: "white",
                  height: 20,
                  fontSize: "0.65rem",
                  "& .MuiChip-icon": {
                    color: "inherit",
                  },
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Navigation Menu */}
      <Box sx={{ overflow: "auto", px: 1, position: "relative", zIndex: 1 }}>
        <Typography
          variant="overline"
          sx={{
            px: 2,
            py: 1,
            color: "text.secondary",
            fontWeight: 600,
            fontSize: "0.75rem",
            letterSpacing: 1,
          }}
        >
          Navigation
        </Typography>

        <List sx={{ py: 1 }}>
          {menuItems.map((item) => (
            <StyledListItem key={item.text} item={item} />
          ))}
        </List>

        <Divider
          sx={{
            my: 2,
            mx: 2,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
          }}
        />

        {/* Quick Stats Section */}
        <Box sx={{ p: 2 }}>
          <Typography
            variant="overline"
            sx={{
              color: "text.secondary",
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: 1,
              mb: 2,
              display: "block",
            }}
          >
            Quick Stats
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {[
              { label: "Active Models", value: "3", color: "#f093fb" },
              { label: "Datasets", value: "12", color: "#4facfe" },
              { label: "Visualizations", value: "8", color: "#8B5CF6" },
            ].map((stat, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 1.5,
                  borderRadius: 2,
                  background: `linear-gradient(135deg, ${alpha(
                    stat.color,
                    0.08
                  )} 0%, ${alpha(stat.color, 0.04)} 100%)`,
                  border: `1px solid ${alpha(stat.color, 0.1)}`,
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {stat.label}
                </Typography>
                <Chip
                  label={stat.value}
                  size="small"
                  sx={{
                    background: `linear-gradient(135deg, ${
                      stat.color
                    } 0%, ${alpha(stat.color, 0.8)} 100%)`,
                    color: "white",
                    fontWeight: 600,
                    height: 22,
                    fontSize: "0.7rem",
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box>

        {/* Footer */}
        <Box sx={{ p: 2, mt: 2 }}>
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              background: alpha("#667eea", 0.05),
              border: `1px solid ${alpha("#667eea", 0.1)}`,
              textAlign: "center",
            }}
          >
            <Avatar
              sx={{
                width: 24,
                height: 24,
                mx: "auto",
                mb: 1,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              }}
            >
              <Assessment sx={{ fontSize: 14 }} />
            </Avatar>
            <Typography variant="caption" color="text.secondary">
              Population Analytics v2.0
            </Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}

export default Sidebar;
