import { skillGroups } from "@/data/site";

export function SkillsGrid() {
  return (
    <dl className="skills">
      {skillGroups.map((group) => (
        <div key={group.title}>
          <dt>{group.title}</dt>
          <dd>{group.skills.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
