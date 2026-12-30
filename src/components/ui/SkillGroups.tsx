import { skillGroups } from "@/data/skills";
import { Badge } from "./Badge";

/** Skills by category, shared by the homepage and the About page. */
export function SkillGroups() {
  return (
    <div className="space-y-10">
      {skillGroups.map((group) => (
        <div key={group.title}>
          <h3 className="text-h3 font-semibold">{group.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {group.skills.map((skill) => (
              <li key={skill}>
                <Badge>{skill}</Badge>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
