'use client';
import React, { useState } from 'react';

export default function QuestionPage({ question, onAnswer }) {
  const [answer, setAnswer] = useState('');

  const handleChange = (e) => {
    setAnswer(e.target.value);
    onAnswer(e.target.value);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow space-y-4">
      <p className="font-bold text-lg">{question.question}</p>

      {/* Render input based on type */}
      {question.type === 'fill' || question.type === 'short' ? (
        <input
          type="text"
          value={answer}
          onChange={handleChange}
          placeholder="Your answer"
          className="border p-2 w-full rounded"
        />
      ) : null}

      {question.type === 'radio' &&
        question.options.map((opt, i) => (
          <label key={i} className="flex items-center gap-2">
            <input
              type="radio"
              name={question.id}
              value={opt}
              onChange={(e) => onAnswer(e.target.value)}
            />
            {opt}
          </label>
        ))}

      {question.type === 'checkbox' &&
        question.options.map((opt, i) => (
          <label key={i} className="flex items-center gap-2">
            <input
              type="checkbox"
              value={opt}
              onChange={(e) => {
                const value = e.target.checked
                  ? [...(answer || []), opt]
                  : (answer || []).filter((v) => v !== opt);
                setAnswer(value);
                onAnswer(value);
              }}
            />
            {opt}
          </label>
        ))}

      {question.type === 'boolean' && (
        <div className="flex gap-4">
          {['True', 'False'].map((val) => (
            <label key={val} className="flex items-center gap-2">
              <input
                type="radio"
                name={question.id}
                value={val}
                onChange={(e) => onAnswer(e.target.value)}
              />
              {val}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
