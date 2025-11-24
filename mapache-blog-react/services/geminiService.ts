import { GoogleGenAI } from "@google/genai";
import { Post } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; // Ensure this is available in your environment
const ai = new GoogleGenAI({ apiKey });

export const askBlogAssistant = async (query: string, contextPosts: Post[]): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment.";
  }

  // Create a context string from the posts
  const context = contextPosts.slice(0, 10).map(p => 
    `- Title: ${p.title}\n  Tag: ${p.primary_tag?.name}\n  Excerpt: ${p.excerpt}`
  ).join('\n\n');

  const systemInstruction = `You are a helpful Blog Assistant for "Mapache Blog". 
  You help users find interesting articles or summarize themes based on the list of recent posts provided.
  Be concise, friendly, and encourage reading. 
  
  Here are the recent posts:
  ${context}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster, simple chat responses
      }
    });
    
    return response.text || "I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the AI service right now.";
  }
};
