import SubgroupClient from "./SubgroupClient";

export default function SubgroupPage({ params }) {
  return <SubgroupClient group={params.group} />;
}
