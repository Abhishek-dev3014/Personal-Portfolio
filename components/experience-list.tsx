import { Minus, Plus } from "lucide-react";
import type { ExperienceItem } from "@/data/site";

export function ExperienceList({ items, compact = false }: { items: ExperienceItem[]; compact?: boolean }) {
  return (
    <div className="experience-list">
      {items.map((item) => (
        <details key={item.organization} open={!compact}>
          <summary>
            <span className="dates">{item.period}</span>
            <span className="organization">{item.organization}</span>
            <span className="job">{item.role}</span>
            <span className="disclosure"><Plus size={20} /><Minus size={20} /></span>
          </summary>
          <div className="job-description">
            <p>{[item.headlineRole, item.location, item.workMode].filter(Boolean).join(" · ")}</p>
            <ul>{item.bullets.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        </details>
      ))}
    </div>
  );
}
