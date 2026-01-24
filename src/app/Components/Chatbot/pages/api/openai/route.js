// OpenAI API key required for this feature
// import OpenAI from "openai";

// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req) {
  try {
    const { message } = await req.json();

    // Commented out due to missing API key - return mock response
    /*
    const response = await openai.responses.create({
      model: "gpt-5-mini",
      input: message
    });
    const reply = response.output_text || "No reply";
    */

    const reply = `Echo: ${message} (Chatbot feature disabled - no API key configured)`;
    return new Response(JSON.stringify({ reply }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ reply: "Error! Try again." }), { status: 500 });
  }
}

