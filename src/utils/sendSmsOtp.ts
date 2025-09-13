// src/utils/sendSmsOtp.ts
// Utility to send OTP via SMSAlert API

import axios from "axios";

export async function sendSmsOtp({ mobile, otp }: { mobile: string; otp: string }) {
  try {
    const response = await axios.post('http://localhost:4000/api/send-otp', { mobile, otp });
    console.log('Backend OTP response:', response.data);
    return { status: response.status, data: response.data };
  } catch (error: any) {
    console.error('Backend OTP error:', error);
    return { status: error?.response?.status || 500, error: error.message };
  }
}
