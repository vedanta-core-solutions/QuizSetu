import SubgroupClient from "./SubgroupClient";

export default function GroupPage({ params }) {
  // params.group comes from URL: /quiz/[group]
  // During static generation, params may be undefined
  if (!params?.group) {
    return null;
  }
  return <SubgroupClient group={params.group} />;
}
