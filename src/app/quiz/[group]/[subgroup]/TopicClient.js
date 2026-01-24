"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function TopicClient({ group, subgroup }) {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  const cleanGroup = group.replace(/-/g, " ");
  const cleanSubgroup = subgroup.replace(/-/g, " ");

  useEffect(() => {
    fetch("/api/quiz")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(
          item =>
            item.group.toLowerCase() === cleanGroup.toLowerCase() &&
            item.subgroup.toLowerCase() === cleanSubgroup.toLowerCase()
        );
        const uniqueTopics = [...new Set(filtered.map(item => item.topic))];
        setTopics(uniqueTopics);
        setLoading(false);
        let a=10
      })
      .catch(console.error);
  }, [cleanGroup, cleanSubgroup]);

  if (loading) return <p className="text-center mt-10">Loading topics...</p>;
  if (!topics.length) return <p className="text-center mt-10">No topics found.</p>;

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {topics.map(topic => (
        <Link
          key={topic}
          href={`/quiz/${group}/${subgroup}/${topic.toLowerCase().replace(/\s+/g, "-")}`}
          className="border rounded-lg p-6 shadow hover:shadow-lg transition text-center bg-white"
        >
          {topic}
        </Link>
      ))}
    </div>
  );
}
