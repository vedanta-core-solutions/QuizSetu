import TopicClient from "./TopicClient";

export default function SubgroupPage({ params }) {
  // During static generation, params may be undefined
  if (!params?.group || !params?.subgroup) {
    return null;
  }
  // Pass group and subgroup to client component
  return <TopicClient group={params.group} subgroup={params.subgroup} />;
}
