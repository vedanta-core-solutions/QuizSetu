"use client";
import { useState, useEffect } from "react";

export default function QuizClient({ group, subgroup, topic }) {
  const [questions, setQuestions] = useState([]);

  // Decode slugs to match API data
  const cleanGroup = group.replace(/-/g, " ");
  const cleanSubgroup = subgroup.replace(/-/g, " ");
  const cleanTopic = topic.replace(/-/g, " ");

  useEffect(() => {
    fetch("/api/quiz")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(
          q =>
            q.group.toLowerCase() === cleanGroup.toLowerCase() &&
            q.subgroup.toLowerCase() === cleanSubgroup.toLowerCase() &&
            q.topic.toLowerCase() === cleanTopic.toLowerCase()
        );
        setQuestions(filtered);
      });
  }, [cleanGroup, cleanSubgroup, cleanTopic]);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      {questions.length === 0 ? (
        <p>No questions found for this topic.</p>
      ) : (
        questions.map((q, i) => (
          <div key={i} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <p className="font-semibold mb-2">{q.question}</p>
            <div className="flex flex-col gap-2">
              {(q.type === "boolean" ? ["True", "False"] : q.options).map((opt, idx) => (
                <label key={idx} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type={q.type === "checkbox" ? "checkbox" : "radio"}
                    name={`q-${i}`}
                    className="accent-blue-600"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
