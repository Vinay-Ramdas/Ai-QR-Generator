import React, { useState, useRef } from "react";
import { Box, Button, TextField, Typography, Tabs, Tab } from "@mui/material";
import { QRCodeSVG } from "qrcode.react";

const QRGenerator = () => {
  const [url, setUrl] = useState("");
  const [prompt, setPrompt] = useState("");
  const [finalImage, setFinalImage] = useState(null);
  const [tab, setTab] = useState(0);
  const qrRef = useRef();

  const handleGenerateAI = async () => {
    if (!url || !prompt) {
      alert("Please enter both URL and AI prompt!");
      return;
    }

    // Get AI background from Pollinations
    const aiUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      prompt
    )}`;
    const aiImg = new Image();
    aiImg.crossOrigin = "anonymous";
    aiImg.src = aiUrl;

    aiImg.onload = () => {
      const qrSvg = qrRef.current.querySelector("svg");
      const xml = new XMLSerializer().serializeToString(qrSvg);
      const svg64 = btoa(xml);
      const qrImg = new Image();
      qrImg.src = "data:image/svg+xml;base64," + svg64;

      qrImg.onload = () => {
        const size = 512;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(aiImg, 0, 0, size, size);
        ctx.globalAlpha = 0.85;
        ctx.drawImage(qrImg, 0, 0, size, size);
        ctx.globalAlpha = 1;

        setFinalImage(canvas.toDataURL("image/png"));
      };
    };
  };

  return (
    <Box sx={{ p: 3, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        QR Code Generator
      </Typography>

      {/* Tabs for switching modes */}
      <Tabs
        value={tab}
        onChange={(e, newValue) => setTab(newValue)}
        centered
        sx={{ mb: 3 }}
      >
        <Tab label="Basic QR" />
        <Tab label="AI Artistic QR" />
      </Tabs>

      {tab === 0 && (
        <>
          <TextField
            label="Enter URL"
            fullWidth
            sx={{ mb: 2 }}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          {url && (
            <Box sx={{ mt: 2 }}>
              <QRCodeSVG value={url} size={256} fgColor="#000000" />
            </Box>
          )}
        </>
      )}

      {tab === 1 && (
        <>
          <TextField
            label="Enter URL"
            fullWidth
            sx={{ mb: 2 }}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <TextField
            label="Enter AI Prompt"
            fullWidth
            sx={{ mb: 2 }}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <Button variant="contained" onClick={handleGenerateAI}>
            Generate AI QR
          </Button>

          <div ref={qrRef} style={{ display: "none" }}>
            <QRCodeSVG
              value={url}
              size={512}
              bgColor="transparent"
              fgColor="#000000"
            />
          </div>

          {finalImage && (
            <Box sx={{ mt: 3 }}>
              <Typography>Final AI QR (Scannable):</Typography>
              <img src={finalImage} alt="AI QR" width="300" />
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default QRGenerator;
