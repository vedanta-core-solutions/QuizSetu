// OpenAI API key required for this feature
// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    // Commented out due to missing API key - return mock response
    /*
    const response = await openai.responses.create({
      model: "gpt-5-nano",
      input: message,
    });
    res.status(200).json({ reply: response.output_text });
    */

    res.status(200).json({ reply: `Echo: ${message} (Chatbot feature disabled - no API key configured)` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "OpenAI request failed" });
  }
}

