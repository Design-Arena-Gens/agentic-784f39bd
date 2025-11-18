"use client";

import { LinkOpportunity } from "@/data/opportunities";
import styles from "./priority-canvas.module.css";

type Props = {
  opportunities: LinkOpportunity[];
};

export default function PriorityCanvas({ opportunities }: Props) {
  const launchBoosters = opportunities
    .filter(
      (item) =>
        item.domainAuthority >= 75 &&
        (item.outreachDifficulty === "Easy" || item.outreachDifficulty === "Moderate")
    )
    .slice(0, 4);

  const authorityCompounding = opportunities
    .filter((item) => item.domainAuthority >= 90)
    .slice(0, 4);

  const narrativeDrivers = opportunities
    .filter((item) => ["Press & PR", "Thought Leadership"].includes(item.category))
    .slice(0, 4);

  const communitySignals = opportunities
    .filter((item) => ["Community", "Foundational Directory", "Niche Directory"].includes(item.category))
    .slice(0, 4);

  return (
    <section className={styles.wrapper}>
      <h2>Priority canvas</h2>
      <p>
        Align execution around the four growth pillars. Each list updates with your
        current filters so you always see the highest leverage moves.
      </p>
      <div className={styles.grid}>
        <Quadrant title="Launch boosters" subtitle="Fast traction + high DA" items={launchBoosters} />
        <Quadrant title="Authority compounding" subtitle="Build topical dominance" items={authorityCompounding} />
        <Quadrant title="Narrative drivers" subtitle="Earn trust through stories" items={narrativeDrivers} />
        <Quadrant title="Community signals" subtitle="Show up where Muslims gather" items={communitySignals} />
      </div>
    </section>
  );
}

type QuadrantProps = {
  title: string;
  subtitle: string;
  items: LinkOpportunity[];
};

function Quadrant({ title, subtitle, items }: QuadrantProps) {
  return (
    <div className={styles.quadrant}>
      <header>
        <h3>{title}</h3>
        <span>{subtitle}</span>
      </header>
      {items.length === 0 ? (
        <p className={styles.empty}>No matches yet – adjust filters.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>
              <span>DA {item.domainAuthority}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
