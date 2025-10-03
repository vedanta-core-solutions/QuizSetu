"use client";

import { useState, useEffect } from "react";

export default function GoogleQuizPage() {
  // ---------- State ----------
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ---------- Fetch quiz data ----------
  useEffect(() => {
    fetch("/api/googlequiz")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load quiz. Please try again later.");
        setLoading(false);
      });
  }, []);

  // ---------- Loading / Error / No quiz ----------
  if (loading) {
    return <p className="text-center mt-10">Loading quiz...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  if (!questions.length) {
    return <p className="text-center mt-10">No quiz found.</p>;
  }

  const question = questions[current];

  // ---------- Handle answer selection ----------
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

  // ---------- Next / Finish ----------
  const handleNext = () => {
    const isCorrect =
      (question.type === "checkbox" &&
        JSON.stringify(selected?.sort()) === JSON.stringify(question.answer.sort())) ||
      selected === question.answer;

    if (isCorrect) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  // ---------- Finished Screen ----------
  if (finished) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Quiz Finished!</h2>
        <p className="text-lg">
          Your score: {score} / {questions.length}
        </p>
      </div>
    );
  }

  // ---------- Quiz UI ----------
  return (
    <main className="max-w-lg mx-auto p-6 space-y-4">
      <h2 className="text-xl font-bold">{question.question}</h2>

      {/* Radio Questions */}
      {question.type === "radio" &&
        question.options.map((opt, idx) => (
          <label
            key={idx}
            className={`block p-2 border rounded mb-2 cursor-pointer transition ${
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

      {/* Checkbox Questions */}
      {question.type === "checkbox" &&
        question.options.map((opt, idx) => (
          <label
            key={idx}
            className={`block p-2 border rounded mb-2 cursor-pointer transition ${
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

      {/* Text Questions */}
      {question.type === "text" && (
        <input
          type="text"
          value={selected || ""}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Type your answer"
        />
      )}

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={!selected || (question.type === "checkbox" && selected.length === 0)}
        className="w-full p-2 bg-green-600 text-white rounded disabled:bg-gray-400"
      >
        {current + 1 === questions.length ? "Finish" : "Next"}
      </button>
    </main>
  );
}
