import QuizClient from "./client";

export default function TopicPage({ params }) {
  // During static generation, params may be undefined
  if (!params?.group || !params?.subgroup || !params?.topic) {
    return null;
  }
  // Pass group, subgroup, and topic to client component
  return (
    <QuizClient
      group={params.group}
      subgroup={params.subgroup}
      topic={params.topic}
    />
  );
}
