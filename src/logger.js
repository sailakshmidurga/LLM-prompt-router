import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const logFilePath = path.join("logs", "route_log.jsonl");

export function logRequest(message, intent, confidence, response) {

  const logEntry = {
    id: uuidv4(),
    timestamp: new Date().toISOString(),
    message: message,
    intent: intent,
    confidence: confidence,
    response: response
  };

  const logLine = JSON.stringify(logEntry) + "\n";

  fs.appendFileSync(logFilePath, logLine, "utf8");

}