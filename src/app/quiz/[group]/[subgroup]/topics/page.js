import QuizClient from "./QuizClient";

export default function QuizPage({ params }) {
  return (
    <QuizClient
      group={params.group}
      subgroup={params.subgroup}
      topic={params.topic}
    />
  );
}
