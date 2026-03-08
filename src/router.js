import Groq from "groq-sdk";
import dotenv from "dotenv";
import prompts from "./prompts.js";
import { classifyIntent } from "./classifier.js";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function routeAndRespond(message) {

  const intentData = await classifyIntent(message);

  const intent = intentData.intent;
  const confidence = intentData.confidence;

  if (intent === "unclear") {

    return {
      intent,
      confidence,
      response: "Could you clarify your request?"
    };

  }

  const systemPrompt = prompts[intent];

  try {

    const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      temperature: 0.7
    });

    const finalResponse = response.choices[0].message.content;

    return {
      intent,
      confidence,
      response: finalResponse
    };

  } catch (error) {

    return {
      intent,
      confidence,
      response: "Error generating response."
    };

  }

}