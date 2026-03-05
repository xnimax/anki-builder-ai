import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const apiKey = process.env.OPENAI_API_KEY;

export const askChatGPT = async (question) => {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant. Respond in plain text, no markdown, no JSON. Answer In both English and Farsi. (important) Make sure to replace any html tags with [] instead of <> for example <code> becomes [code] and </code> becomes [/code].",
          },
          { role: "user", content: question },
        ],
        max_tokens: 200,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      },
    );

    const answer = response.data.choices[0].message.content;
    console.log("ChatGPT says:", answer);
    return answer;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
  }
};
