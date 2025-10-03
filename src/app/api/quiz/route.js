import { parse } from "papaparse";

export async function GET() {
  try {
    const res = await fetch(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSVh0QKL9lOt2ulvvQwcOJLp_XzNoNAd3KC0DSm9bXpKP6W0VCfY-tJ7ZkSVMBiYMfRQV6Iun9v-DNX/pub?gid=1258114459&single=true&output=csv"
    );
    const csvText = await res.text();

    // Parse CSV with headers
    const parsed = parse(csvText, { header: true, skipEmptyLines: true });

    const quizData = parsed.data.map(row => ({
      group: row.Group?.trim() || "",
      subgroup: row.SubGroup?.trim() || "",
      topic: row.Topics?.trim() || "",
      type: row.type?.toLowerCase().trim() || "multiple", // default to multiple choice
      question: row.Questions?.trim() || "",
      // Use tilted options "|" and trim each one
      options: row.options
        ? row.options
            .split("|")
            .map(opt => opt.trim())
            .filter(opt => opt.length > 0)
        : [],
      answer: row.Answer?.trim() || ""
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
