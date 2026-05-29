/**
 * author Prasad Mahabare
 * created on 30-05-2026-02h-05m
 * github: https://github.com/MahabarePS
 * copyright 2026
*/
// require('dotenv').config();

// const sendToWebhook = require('./webhook');

// async function startAssistant() {

//   console.log("AI Voice Assistant Started");

//   // Simulated collected data

//   const collectedData = {

//     name: "Prasad",

//     requirement:
//       "Looking for embedded systems internship"
//   };

//   console.log(collectedData);

//   await sendToWebhook(collectedData);

//   console.log("Conversation completed");
// }

// module.exports = startAssistant;
require('dotenv').config();

const readline = require('readline');

const sendToWebhook = require('./webhook');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Store conversation data

const userData = {
  name: "",
  requirement: ""
};

async function startAssistant() {

  console.log("\nAssistant:");
  console.log("Hello! Welcome.\n");

  askName();
}

function askName() {

  rl.question("Assistant: May I know your name?\n\nYou: ", (name) => {

    userData.name = name;

    console.log(`\nAssistant: Nice to meet you ${name}.\n`);

    askRequirement();
  });
}

function askRequirement() {

  rl.question(
    "Assistant: What requirement do you have today?\n\nYou: ",
    async (requirement) => {

      userData.requirement = requirement;

      console.log(
        "\nAssistant: Thank you. I have recorded your requirement.\n"
      );

      console.log("Collected Data:");
      console.log(userData);

      // Send to webhook

      await sendToWebhook(userData);

      console.log("\nWebhook sent successfully.");

      rl.close();
    }
  );
}

module.exports = startAssistant;