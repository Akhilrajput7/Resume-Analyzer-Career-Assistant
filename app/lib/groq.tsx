import Groq from "groq-sdk";
import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat/completions";


const DEFAULT_MODEL = "openai/gpt-oss-120b";
const model = process.env.GROQ_MODEL || DEFAULT_MODEL;

 export async function getChat(messages: ChatCompletionMessageParam[]) {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const response = await groq.chat.completions.create({
    model,
    messages,
    temperature:0.2,
    max_tokens:2000,
    response_format:{type:"json_object"}
  }); 
  console.log("response ", response.choices[0].message.content);
 return response.choices[0].message.content;
}

