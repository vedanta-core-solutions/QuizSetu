import { parse } from "papaparse";

export async function GET() {
  try {
    const res = await fetch(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSVh0QKL9lOt2ulvvQwcOJLp_XzNoNAd3KC0DSm9bXpKP6W0VCfY-tJ7ZkSVMBiYMfRQV6Iun9v-DNX/pub?gid=1258114459&single=true&output=csv"
    );
    const csvText = await res.text();
    const parsed = parse(csvText, { header: true, skipEmptyLines: true });

    const quizData = parsed.data.map(row => ({
      group: row.Group,
      subgroup: row.SubGroup,
      topic: row.Topics,
      type: row.type.toLowerCase(), // ensure lowercase for comparison
      question: row.Questions,
      options: [row.option1, row.option2, row.option3, row.option4].filter(Boolean),
      answer: row.Answer
    }));

    return new Response(JSON.stringify(quizData));
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to fetch quiz" }), { status: 500 });
  }
}
