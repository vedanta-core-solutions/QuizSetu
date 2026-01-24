'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function RandomQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Random colors for background hover effects
  const colors = [
    "bg-red-200 hover:bg-gradient-to-r hover:from-red-400 hover:to-pink-400",
    "bg-blue-200 hover:bg-gradient-to-r hover:from-blue-400 hover:to-indigo-400",
    "bg-green-200 hover:bg-gradient-to-r hover:from-green-400 hover:to-emerald-400",
    "bg-yellow-200 hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-400",
    "bg-purple-200 hover:bg-gradient-to-r hover:from-purple-400 hover:to-fuchsia-400",
    "bg-pink-200 hover:bg-gradient-to-r hover:from-pink-400 hover:to-rose-400",
    "bg-indigo-200 hover:bg-gradient-to-r hover:from-indigo-400 hover:to-blue-500",
    "bg-orange-200 hover:bg-gradient-to-r hover:from-orange-400 hover:to-red-400",
  ];



  useEffect(() => {
    fetch("/api/random")
      .then(res => res.json())
      .then(data => {
        // Pick 16 random quizzes for display
        const shuffled = data.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 16);
        setQuizzes(selected);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  if (loading) return <p className="text-center mt-10">Loading quizzes...</p>;
  if (!quizzes.length) return <p className="text-center mt-10">No quizzes found.</p>;

  return (
    <section className="w-full">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <span className="animate-pulse text-red-500 text-3xl">🔥</span>
        <span>Random Quizzes</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {quizzes.map((quiz, i) => (
          <Link
            key={quiz.id || i}
            href={`/quiz/${quiz.group.toLowerCase().replace(/\s+/g, "-")}`} // go to group page
            className={`border rounded-lg p-4 text-center shadow transition cursor-pointer duration-300 ${colors[i % colors.length]} flex flex-col items-center justify-center`}
          >
            <Image
              src={`/quiz-icons/quiz-${(i % 16) + 1}.webp`}
              alt={quiz.topic}
              width={80}
              height={80}
              className="object-contain mb-3"
            />
            <span className="font-semibold text-lg">Random Quiz</span>

          </Link>
        ))}
      </div>
    </section>
  );
}


