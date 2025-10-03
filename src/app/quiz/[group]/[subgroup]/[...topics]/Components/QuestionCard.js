"use client";

export default function QuestionCard({ question, selectedAnswer, onSelectAnswer }) {
  const options = question.type === "boolean" ? ["True", "False"] : question.options;

  return (
    <div className="mb-6">
      <h3 className="text-xl md:text-2xl font-semibold mb-4">{question.question}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onSelectAnswer(opt)}
            className={`p-4 border rounded shadow hover:bg-blue-100 transition text-left flex items-center gap-2
              ${selectedAnswer === opt ? "bg-blue-100" : "bg-white"}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
