// src/server/sendOtp.js
// Simple Node.js Express endpoint to send OTP via SMSAlert

const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.post('/api/send-otp', async (req, res) => {
  const { mobile, otp } = req.body;
  const apiKey = "68c5b24c66240"; // Replace with your API key
  const senderId = "SARFUL"; // Replace with your approved sender ID
  const template = `Hello, your OTP is [otp length=\"6\"]`;
  const url = `https://www.smsalert.co.in/api/mverify.json`;
  const params = new URLSearchParams({
    apikey: apiKey,
    sender: senderId,
    mobileno: mobile,
    template: template.replace('[otp length="6"]', otp)
  });

  try {
    const response = await axios.post(url, params);
    res.status(response.status).json(response.data);
  } catch (error) {
    res.status(error?.response?.status || 500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`OTP server running on port ${PORT}`);
});
