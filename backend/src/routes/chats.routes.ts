import express from "express"
import type { Message } from "../types/message.types.js"
import { generateAIResponse } from "../services/gemini.services.js"


const chatRouter = express.Router()

const messages: Message[] = []

chatRouter.post('/', async (req, res) => {
    console.log(req.body)
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        messages.push({
            role: "user",
            parts: [
                {
                    text: message
                },
            ],
        });

        const response = await generateAIResponse(messages);

        messages.push({
            role: "model",
            parts: [
                {
                    text: response
                },
            ],
        });

        res.json({
            response
        })

    } catch (err) {
        console.error("FULL ERROR:", err);

        return res.status(500).json({
            error: "Something went wrong"
        });
    }
})

export default chatRouter