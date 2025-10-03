"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function SubgroupClient({ group }) {
  const [subgroups, setSubgroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const cleanGroup = group.replace(/-/g, " "); // only group exists here

  useEffect(() => {
    fetch("/api/quiz")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(
          item => item.group.toLowerCase() === cleanGroup.toLowerCase()
        );
        const uniqueSubgroups = [...new Set(filtered.map(item => item.subgroup))];
        setSubgroups(uniqueSubgroups);
        setLoading(false);
      })
      .catch(console.error);
  }, [cleanGroup]);

  if (loading) return <p className="text-center mt-10">Loading subgroups...</p>;
  if (!subgroups.length) return <p className="text-center mt-10">No subgroups found.</p>;

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-3 gap-4">
      {subgroups.map(subgroup => (
        <Link
          key={subgroup}
          href={`/quiz/${group}/${subgroup.toLowerCase().replace(/\s+/g, "-")}`}
          className="border rounded-lg p-6 shadow hover:shadow-lg transition text-center"
        >
          {subgroup}
        </Link>
      ))}
    </div>
  );
}
