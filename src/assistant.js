/**
 * author Prasad Mahabare
 * created on 30-05-2026-02h-05m
 * github: https://github.com/MahabarePS
 * copyright 2026
*/
require('dotenv').config();

const sendToWebhook = require('./webhook');

async function startAssistant() {

  console.log("AI Voice Assistant Started");

  // Simulated collected data

  const collectedData = {

    name: "Prasad",

    requirement:
      "Looking for embedded systems internship"
  };

  console.log(collectedData);

  await sendToWebhook(collectedData);

  console.log("Conversation completed");
}

module.exports = startAssistant;