import SubgroupClient from "./SubgroupClient";

export default function GroupPage({ params }) {
  return <SubgroupClient group={params.group} />;
}
