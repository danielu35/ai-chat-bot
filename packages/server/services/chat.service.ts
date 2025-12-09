
import { conversationRepository } from "../repository/conversation.repository";
import { OpenAI } from "openai";

// Initialize OpenAI client - This should ideally be done once and reused
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

type ChatResponse = {
    id: string;
    message: string;
};

// Public Interface for chat service
export const chatService = {
    async sendMessage(prompt: string, conversationId: string): Promise<ChatResponse> {

        const response = await client.responses.create({
            model: 'gpt-4o-mini',
            input: prompt,
            temperature: 0.2,
            max_output_tokens: 100,
            previous_response_id: conversationRepository.getLastResponseId(conversationId),
        })

        conversationRepository.setLastResponseId(conversationId, response.id);

        return {
            id: response.id,
            message: response.output_text
        };
    }
}