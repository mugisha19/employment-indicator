import React from "react";
import {
  Card as MuiCard,
  CardContent,
  CardActions,
  Typography,
  Box,
} from "@mui/material";

function Card({
  title,
  icon,
  children,
  actions,
  color = "primary.main",
  elevation = 1,
  sx = {},
}) {
  return (
    <MuiCard
      elevation={elevation}
      className="card-hover"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
        ...sx,
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        {(title || icon) && (
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            {icon && <Box sx={{ color, mr: 1 }}>{icon}</Box>}
            {title && (
              <Typography variant="h6" component="div" sx={{ fontWeight: 500 }}>
                {title}
              </Typography>
            )}
          </Box>
        )}

        {children}
      </CardContent>

      {actions && <CardActions sx={{ p: 2, pt: 0 }}>{actions}</CardActions>}
    </MuiCard>
  );
}

export default Card;
