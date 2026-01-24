'use client';
import { useEffect, useState } from "react";
import Link from "next/link";

export default function TopicClient({ group, subgroup }) {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  const cleanGroup = group.replace(/-/g, " ");
  const cleanSubgroup = subgroup.replace(/-/g, " ");

  useEffect(() => {
    fetch("/api/random")
      .then(res => res.json())
      .then(data => {
        // Filter by group and subgroup from sheet
        const filtered = data.filter(
          item =>
            item.group.toLowerCase() === cleanGroup.toLowerCase() &&
            item.subgroup.toLowerCase() === cleanSubgroup.toLowerCase()
        );
        // Get unique topics
        const uniqueTopics = [...new Set(filtered.map(item => item.topic))];
        setTopics(uniqueTopics);
        setLoading(false);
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
