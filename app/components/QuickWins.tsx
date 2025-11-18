"use client";

import Link from "next/link";
import { LinkOpportunity } from "@/data/opportunities";
import styles from "./quick-wins.module.css";

type Status = "Queued" | "In Progress" | "Live";

type Props = {
  opportunities: LinkOpportunity[];
  statusMap: Record<string, Status>;
};

export default function QuickWins({ opportunities, statusMap }: Props) {
  const candidates = opportunities
    .filter((item) => item.outreachDifficulty === "Easy" && item.estimatedCost !== "Paid")
    .sort((a, b) => b.domainAuthority - a.domainAuthority)
    .slice(0, 3);

  const statusClassName: Record<Status, string> = {
    Queued: styles.Queued,
    "In Progress": styles.InProgress,
    Live: styles.Live,
  };

  return (
    <section className={styles.wrapper}>
      <header className={styles.header}>
        <span>Rapid execution</span>
        <h2>Quick wins</h2>
      </header>
      <ul className={styles.list}>
        {candidates.map((item) => {
          const status = statusMap[item.id] ?? "Queued";
          return (
            <li key={item.id} className={styles.item}>
              <div>
                <strong>{item.name}</strong>
                <p>{item.pitchAngle}</p>
              </div>
              <div className={styles.meta}>
                <span className={`${styles.status} ${statusClassName[status]}`}>
                  {status}
                </span>
                <Link href={item.url} target="_blank" rel="noopener noreferrer">
                  Start now
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
