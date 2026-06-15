import "dotenv/config";
import readline from "readline";

import { ChatMistralAI } from "@langchain/mistralai";
import {
  HumanMessage,
  AIMessage,
  SystemMessage,
} from "@langchain/core/messages";

const model = new ChatMistralAI({
  apiKey: process.env.MISTRAL_API_KEY,
  model: "mistral-small-latest",
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const messages = [
  new SystemMessage(
    "You are a funny AI agent. Respond with humor and keep answers short."
  ),
];

async function chat() {
  rl.question("You: ", async (input) => {
    if (input.toLowerCase() === "exit") {
      rl.close();
      console.log(messages)
      return;
    }

    messages.push(new HumanMessage(input));

    const response = await model.invoke(messages);

    console.log("Bot:", response.content);

    messages.push(new AIMessage(response.content));

    chat();
  });
}

chat();