import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // frontend me direct use karne ke liye
});

export const getAIResponse = async (userMessage) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful chatbot for Indas Printing. Reply in Hindi & English.",
        },
        { role: "user", content: userMessage },
      ],
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("AI Error:", error);
    return "Sorry, I couldn't process your message.";
  }
};
