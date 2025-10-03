import TopicClient from "./TopicClient";

export default function TopicPage({ params }) {
  return <TopicClient group={params.group} subgroup={params.subgroup} />;
}
