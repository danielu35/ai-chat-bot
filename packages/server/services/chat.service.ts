
import { conversationRepository } from "../repository/conversation.repository";
import { OpenAI } from "openai";
import fs from 'fs';
import path from 'path';
import template from '../prompts/chatbot.txt';

// Initialize OpenAI client - This should ideally be done once and reused
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const parkInfo = fs.readFileSync(
   path.join(__dirname, '..', 'prompts', 'WonderWorld.md'),
   'utf-8'
);
const instructions = template.replace('{{parkInfo}}', parkInfo);

type ChatResponse = {
    id: string;
    message: string;
};

// Public Interface for chat service
export const chatService = {
    async sendMessage(prompt: string, conversationId: string): Promise<ChatResponse> {

        const response = await client.responses.create({
            model: 'gpt-4o-mini',
            instructions,
            input: prompt,
            temperature: 0.2,
            max_output_tokens: 200,
            previous_response_id: conversationRepository.getLastResponseId(conversationId),
        })

        conversationRepository.setLastResponseId(conversationId, response.id);

        return {
            id: response.id,
            message: response.output_text
        };
    }
}