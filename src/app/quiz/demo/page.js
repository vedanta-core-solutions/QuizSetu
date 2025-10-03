"use client";
import { useState } from "react";
import demoQuiz from "@/data/DemoQuiz";

export default function DemoQuizPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = demoQuiz[current];

  const handleAnswer = (option) => {
    if (question.type === "checkbox") {
      setSelected((prev) => {
        if (!prev) return [option];
        if (prev.includes(option)) return prev.filter((o) => o !== option);
        return [...prev, option];
      });
    } else {
      setSelected(option);
    }
  };

  const handleNext = () => {
    // Check answer
    if (
      (question.type === "checkbox" &&
        JSON.stringify(selected?.sort()) ===
          JSON.stringify(question.answer.sort())) ||
      selected === question.answer
    ) {
      setScore(score + 1);
    }

    if (current + 1 < demoQuiz.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  if (finished)
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Quiz Finished!</h2>
        <p className="text-lg">
          Your score: {score} / {demoQuiz.length}
        </p>
      </div>
    );

  return (
    <main className="max-w-lg mx-auto p-6 space-y-4">
      <h2 className="text-xl font-bold">{question.question}</h2>

      {question.type === "radio" &&
        question.options.map((opt, idx) => (
          <label
            key={idx}
            className={`block p-2 border rounded mb-2 cursor-pointer ${
              selected === opt ? "bg-blue-500 text-white" : "bg-gray-100"
            }`}
          >
            <input
              type="radio"
              name="answer"
              className="mr-2"
              checked={selected === opt}
              onChange={() => handleAnswer(opt)}
            />
            {opt}
          </label>
        ))}

      {question.type === "checkbox" &&
        question.options.map((opt, idx) => (
          <label
            key={idx}
            className={`block p-2 border rounded mb-2 cursor-pointer ${
              selected?.includes(opt) ? "bg-blue-500 text-white" : "bg-gray-100"
            }`}
          >
            <input
              type="checkbox"
              name="answer"
              className="mr-2"
              checked={selected?.includes(opt)}
              onChange={() => handleAnswer(opt)}
            />
            {opt}
          </label>
        ))}

      {question.type === "text" && (
        <input
          type="text"
          value={selected || ""}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Type your answer"
        />
      )}

      <button
        onClick={handleNext}
        disabled={!selected || (question.type === "checkbox" && selected.length === 0)}
        className="w-full p-2 bg-green-600 text-white rounded disabled:bg-gray-400"
      >
        {current + 1 === demoQuiz.length ? "Finish" : "Next"}
      </button>
    </main>
  );
}
