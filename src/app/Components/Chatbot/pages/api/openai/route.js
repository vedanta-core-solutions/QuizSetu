import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req) {
  try {
    const { message } = await req.json();
    const response = await openai.responses.create({
      model: "gpt-5-mini",
      input: message
    });
    const reply = response.output_text || "No reply";
    return new Response(JSON.stringify({ reply }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ reply: "Error! Try again." }), { status: 500 });
  }
}
