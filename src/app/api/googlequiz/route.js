import { parse } from "papaparse";

export async function GET() {
  try {
    console.log("Fetching Google Sheets CSV...");
    const res = await fetch(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSVh0QKL9lOt2ulvvQwcOJLp_XzNoNAd3KC0DSm9bXpKP6W0VCfY-tJ7ZkSVMBiYMfRQV6Iun9v-DNX/pub?gid=0&single=true&output=csv"
    );
    console.log("Fetch response status:", res.status);
    const csvText = await res.text();
    console.log("CSV text length:", csvText.length);
    const parsed = parse(csvText, { header: true, skipEmptyLines: true });
    console.log("Parsed data rows:", parsed.data.length);

    const quiz = parsed.data.map((row) => ({
      type: "radio",
      question: row.Questions,
      options: [row.Option1, row.Option2, row.Option3, row.Option4],
      answer: row.Answer,
    }));

    console.log("Quiz questions generated:", quiz.length);
    return Response.json(quiz);
  } catch (err) {
    console.error("API error:", err);
    return new Response(JSON.stringify({ error: "Failed to fetch quiz" }), {
      status: 500,
    });
  }
}
