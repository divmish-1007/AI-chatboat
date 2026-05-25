import { ai } from "../config/gemini.js";
import type { Message } from "../types/message.types.js";

export async function generateAIResponse( messages: Message[] ) {
    const response = await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:messages,
        config:{
            systemInstruction:"You are a helpful AI assistant",
        },
    });
    return response.text || ""
}