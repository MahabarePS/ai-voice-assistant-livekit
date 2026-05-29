/**
 * author Prasad Mahabare
 * created on 30-05-2026-02h-05m
 * github: https://github.com/MahabarePS
 * copyright 2026
*/
const startAssistant = require('./src/assistant');

startAssistant();
// require('dotenv').config();

// const axios = require('axios');

// async function runAssistant() {

//   console.log("Voice Assistant Started");

//   const collectedData = {
//     name: "",
//     requirement: ""
//   };

//   // Simulated conversation flow

//   collectedData.name = "Prasad";

//   collectedData.requirement =
//     "Looking for embedded internship";

//   console.log("Collected:", collectedData);

//   // Send to webhook

//   await axios.post(process.env.WEBHOOK_URL, collectedData);

//   console.log("Data sent to webhook");
// }

// runAssistant();