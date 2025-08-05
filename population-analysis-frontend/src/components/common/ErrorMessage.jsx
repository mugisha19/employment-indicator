import React from "react";
import { Alert, AlertTitle, Box } from "@mui/material";

function ErrorMessage({ title = "Error", message, onClose }) {
  return (
    <Box sx={{ my: 2 }}>
      <Alert severity="error" onClose={onClose}>
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
}

export default ErrorMessage;
