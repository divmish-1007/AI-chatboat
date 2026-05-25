import readline from "readline";
import { ai } from "./gemini.js";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
const messages = [];
function askQuestion(query) {
    return new Promise((resolve) => {
        rl.question(query, resolve);
    });
}
async function main() {
    while (true) {
        const userInput = await askQuestion("\nYou: ");
        if (userInput.toLowerCase() === "exit" ||
            userInput.toLowerCase() === "quit" ||
            userInput.toLowerCase() === "bye") {
            console.log("Good Bye!");
            rl.close();
            process.exit(0);
        }
        messages.push({
            role: "user",
            parts: [
                {
                    text: userInput,
                },
            ],
        });
        try {
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: messages,
                config: {
                    systemInstruction: "You are a helpful AI assistant",
                },
            });
            const assistantReply = response.text || "";
            console.log(`\nAI: ${assistantReply}`);
            messages.push({
                role: "model",
                parts: [
                    {
                        text: assistantReply,
                    },
                ],
            });
            //   console.log("\nConversation State:");
            //   console.dir(messages, { depth: null });
        }
        catch (error) {
            console.error("\nSomething went wrong:");
            console.error(error);
        }
    }
}
main();
