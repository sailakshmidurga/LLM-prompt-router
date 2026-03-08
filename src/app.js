import readline from "readline";
import { routeAndRespond } from "./router.js";
import { logRequest } from "./logger.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("LLM Prompt Router Started");
console.log("Type your message (type 'exit' to quit)\n");

function askUser() {

  rl.question("User: ", async (message) => {

    if (message.toLowerCase() === "exit") {
      rl.close();
      return;
    }

    const result = await routeAndRespond(message);

    console.log("\nIntent:", result.intent);
    console.log("Confidence:", result.confidence);
    console.log("Response:", result.response, "\n");

    logRequest(
      message,
      result.intent,
      result.confidence,
      result.response
    );

    askUser();

  });

}

askUser();