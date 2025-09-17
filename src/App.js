import React from "react";
import { Container, Typography, Box } from "@mui/material";
import QRGenerator from "./components/QRGenerator";

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Box textAlign="center" mb={4}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          🎨 AI QR Code Generator
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Generate a basic QR code or an AI-powered artistic QR code
        </Typography>
      </Box>
      <QRGenerator />
    </Container>
  );
}

export default App;
