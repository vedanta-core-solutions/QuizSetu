"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarClient() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    fetch("/api/quiz")
      .then(res => res.json())
      .then(data => {
        const uniqueGroups = [...new Set(data.map(item => item.group))];
        setGroups(uniqueGroups);
      })
      .catch(err => console.error("Failed to fetch groups:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <nav className="bg-blue-600 text-white p-4 flex justify-center sticky top-0 z-50">
        <span>Loading groups...</span>
      </nav>
    );
  }

  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4 justify-center sticky top-0 z-50">
      {groups.map(group => {
        const slug = group.toLowerCase().replace(/\s+/g, "-");
        const isActive = pathname.includes(`/quiz/${slug}`);

        return (
          <Link
            key={group}
            href={`/quiz/${slug}`}
            className={`px-4 py-2 font-semibold rounded-lg shadow-md transition ${
              isActive
                ? "bg-white text-blue-600"
                : "bg-white text-blue-600 hover:bg-blue-100"
            }`}
          >
            {group}
          </Link>
        );
      })}
    </nav>
  );
}
