/**
 * author Prasad Mahabare
 * created on 30-05-2026-02h-05m
 * github: https://github.com/MahabarePS
 * copyright 2026
*/
const axios = require('axios');

async function sendToWebhook(data) {
  try {

    await axios.post(process.env.WEBHOOK_URL, data);

    console.log("Webhook sent successfully");

  } catch (error) {

    console.error("Webhook Error:", error.message);
  }
}

module.exports = sendToWebhook;