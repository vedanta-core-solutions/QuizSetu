import TopicClient from "./TopicClient";

export default function SubgroupPage({ params }) {
  return <TopicClient group={params.group} subgroup={params.subgroup} />;
}
