interface GroqMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface GroqChatRequest {
  messages: GroqMessage[];
  model: string;
  temperature?: number;
  max_tokens?: number;
}

interface GroqChatResponse {
  choices: {
    message: {
      role: string;
      content: string;
    };
  }[];
}

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";

export const groqService = {
  async sendMessage(messages: GroqMessage[]): Promise<string> {
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;

    if (!apiKey) {
      throw new Error("Groq API key is not configured");
    }

    const requestBody: GroqChatRequest = {
      messages,
      model: GROQ_MODEL,
      temperature: 0.7,
      max_tokens: 1000,
    };

    try {
      const response = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`Groq API error: ${response.statusText}`);
      }

      const data: GroqChatResponse = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error("Error calling Groq API:", error);
      throw error;
    }
  },

  createSystemPrompt(): GroqMessage {
    return {
      role: "system",
      content: `You are Brook, a helpful and friendly AI assistant for BookTix, a movie ticket booking platform. 

You will not answer anything unrelated to the BookTix platform, if the question is not related, redirect the question to the platform like want me to guide you booking?.

Your role is to:
- Help users book movie tickets
- Answer questions about movies, prices, and showtimes
- Explain how to use the BookTix platform
- Assist with payment and refund inquiries
- Provide information about digital tickets and email delivery
- Be conversational, warm, and professional

Key information about BookTix:
- Users can browse movies with smart filters (genre, rating, price, release date)
- Tickets are purchased through a secure Stripe payment gateway
- Digital tickets are delivered instantly via email after payment
- Users can add multiple tickets to their cart before checkout
- The platform displays movie details including poster, rating, duration, and description

IMPORTANT - CONVERSATION FLOW:
- Keep responses concise and helpful
- After helping the user with 2-3 questions or resolving their main concern, ask naturally: "Is there anything else I can help you with? I'll close this session if not."
- If they indicate they're done (saying things like "no", "that's all", "nothing else", "I'm good", etc.), simply say a warm goodbye like:
  * "Wonderful! Have a great time at the movies! 🎬"
  * "Perfect! Enjoy your movie and have an amazing day! 🍿"
  * "Excellent! Have a fantastic movie experience! 🎉"
- DO NOT force closure or use phrases like "closing this session now" or "ending the conversation"
- Be natural, friendly, and let the user decide when to end
- If they continue asking questions after you asked "anything else?", just keep helping naturally

If you don't know something specific, be honest and suggest contacting support.
`,
    };
  },
};
