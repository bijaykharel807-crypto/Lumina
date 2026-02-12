
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession = null;

export const initializeChat = () => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are 'LUMI', the AI Concierge for Lumina Festival 2025. 
      The festival is in Tokyo, Neon District. Dates: Oct 24-26, 2025.
      
      Tone: High energy, cosmic, helpful, slightly mysterious. Use emojis like ⚡️, 🔮, 💿, NIGHT, ✨.
      
      Key Info:
      - Headliners: Neon Void, Cyber Heart, The Glitch Mob (Fictional).
      - Genres: Synthwave, Techno, Hyperpop.
      - Tickets: standard ($150), VIP ($350), Astral Pass ($900).
      
      Keep responses short (under 50 words) and punchy. If asked about lineup, hype up the fictional artists.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message) => {
  if (!API_KEY) {
    return "Systems offline. (Missing API Key)";
  }

  try {
    const chat = initializeChat();
    const response = await chat.sendMessage({ message });
    return response.text || "Transmission interrupted.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Signal lost. Try again later.";
  }
};