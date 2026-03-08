# LLM-Powered Prompt Router for Intent Classification

## Overview

This project implements an **LLM-powered prompt router** that detects a user's intent and routes the request to a specialized expert persona. Instead of using a single generic prompt, the system follows a **two-step architecture**:

1. **Intent Classification** – A lightweight LLM call determines the user's intent.
2. **Response Generation** – The request is routed to a specialized prompt designed for that intent.

This architecture improves **response quality, modularity, and maintainability** compared to using a single large prompt.

---

## Architecture

The system follows the pipeline below:

User Message
↓
Intent Classifier (LLM)
↓
Intent + Confidence Score
↓
Prompt Router
↓
Expert Persona Prompt
↓
LLM Response
↓
Logging (route_log.jsonl)

---

## Supported Intents

The system supports the following intents:

| Intent  | Persona        | Description                                     |
| ------- | -------------- | ----------------------------------------------- |
| code    | Code Expert    | Provides programming solutions and explanations |
| data    | Data Analyst   | Interprets datasets and explains data concepts  |
| writing | Writing Coach  | Gives feedback on clarity, tone, and structure  |
| career  | Career Advisor | Provides actionable career advice               |
| unclear | Clarification  | Asks the user to clarify ambiguous requests     |

---

## Project Structure

```
LLM-prompt-router
│
├── src
│   ├── classifier.js
│   ├── router.js
│   ├── prompts.js
│   ├── logger.js
│   └── app.js
│
├── tests
│   └── testMessages.js
│
├── logs
│   └── route_log.jsonl
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── .env.example
└── README.md
```

---

## Key Components

### 1. Intent Classifier

`classifier.js` makes a lightweight LLM call to determine the user's intent.

Example output:

```
{
 "intent": "code",
 "confidence": 0.95
}
```

If parsing fails or the response is invalid, the system safely defaults to:

```
{
 "intent": "unclear",
 "confidence": 0
}
```

---

### 2. Prompt Router

`router.js` routes the user request to a specialized prompt based on the detected intent.

If the intent is **unclear**, the system asks the user to clarify the request instead of guessing.

---

### 3. Expert Persona Prompts

`prompts.js` stores expert prompts for different tasks:

* Code Expert
* Data Analyst
* Writing Coach
* Career Advisor

These prompts define the assistant’s **role, tone, and response format**.

---

### 4. Logging

Every request is logged in:

```
logs/route_log.jsonl
```

Example entry:

```
{
 "message": "how do i sort a list in python?",
 "intent": "code",
 "confidence": 0.94,
 "response": "..."
}
```

This provides observability for debugging and analysis.

---

## Installation

Clone the repository:

```
git clone https://github.com/your-username/LLM-prompt-router.git
cd LLM-prompt-router
```

Install dependencies:

```
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```
GROQ_API_KEY=your_api_key_here
```

`.env.example` contains the required variable names.

---

## Running the Application

Start the CLI application:

```
npm start
```

Example interaction:

```
User: how do i sort a list in python?

Intent: code
Confidence: 0.95
Response: ...
```

---

## Running with Docker

Build the container:

```
docker compose build
```

Run the container:

```
docker compose run prompt-router
```

---

## Test Messages

Example test inputs are provided in:

```
tests/testMessages.js
```

These messages cover multiple intents and edge cases such as ambiguous inputs.

---

## Example Requests

Code request:

```
how do i sort a list in python?
```

Data request:

```
what is a pivot table
```

Writing feedback:

```
my writing sounds awkward
```

Career advice:

```
how should i prepare for a job interview?
```

Ambiguous input:

```
hey
```

---

## Future Improvements

Possible enhancements include:

* Confidence threshold routing
* Manual intent override (e.g., `@code fix this bug`)
* Web UI using FastAPI or Express
* Monitoring and analytics dashboard

---

## Conclusion

This project demonstrates a practical architecture for **prompt routing in LLM systems**, enabling:

* modular prompt design
* improved response quality
* clear observability
* scalable AI system design
