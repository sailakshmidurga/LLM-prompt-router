import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const classifierPrompt = `
Classify the user's intent.

Choose ONLY one label from this list:
code
data
writing
career
unclear

Return ONLY valid JSON in this format:

{"intent":"label","confidence":0.95}

No explanations.
`;

export async function classifyIntent(message) {

  try {

    const response = await groq.chat.completions.create({
     model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: classifierPrompt },
        { role: "user", content: message }
      ],
      temperature: 0
    });

    const result = response.choices[0].message.content;

    console.log("RAW CLASSIFIER OUTPUT:", result);

    const parsed = JSON.parse(result);

    return parsed;

  } catch (error) {

    console.log("Classifier parse error:", error);

    return {
      intent: "unclear",
      confidence: 0.0
    };

  }

}