import { ai } from "../config/gemini.js";
export async function generateAIResponse(messages) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: messages,
        config: {
            systemInstruction: "You are a helpful AI assistant",
        },
    });
    return response.text || "";
}
