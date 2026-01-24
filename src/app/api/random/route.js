import { parse } from "papaparse";

export async function GET() {
  try {
    const res = await fetch(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSboRk1dc1vGFeXzVtmUU9WK4ARUhyqiDhfj3Xe3i61G6oe1IA_oJvP6FiRhJmWuPoXHHeW8luseWPY/pub?gid=1434336583&single=true&output=csv"
    );
     const csvText = await res.text();

    // Parse CSV with headers
    const parsed = parse(csvText, { header: true, skipEmptyLines: true });

    const quizData = parsed.data.map(row => ({
      id: row.ID?.trim() || "",
      group: row.Group?.trim() || "",
      subgroup: row.Subgroup?.trim() || "",
      topic: row.Topic?.trim() || "",
      type: row.Type?.toLowerCase().trim() || "radio", // default to radio
      question: row.Question?.trim() || "",
      options: row.Options
        ? row.Options.split("|").map(opt => opt.trim()).filter(Boolean)
        : [],
      answer: row["Correct Answer"]?.trim() || ""
    }));

    return new Response(JSON.stringify(quizData), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    console.error("Quiz API Error:", err);
    return new Response(JSON.stringify({ error: "Failed to fetch quiz" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}