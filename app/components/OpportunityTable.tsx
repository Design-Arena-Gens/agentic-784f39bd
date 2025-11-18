"use client";

import Link from "next/link";
import { LinkOpportunity } from "@/data/opportunities";
import styles from "./opportunity-table.module.css";

const statusColors: Record<string, string> = {
  Queued: "#8EA3BF",
  "In Progress": "#F1B10B",
  Live: "#2F9B58",
};

type Status = "Queued" | "In Progress" | "Live";

type Props = {
  opportunities: LinkOpportunity[];
  statuses: Status[];
  statusMap: Record<string, Status>;
  onStatusChange: (id: string, status: Status) => void;
};

export default function OpportunityTable({
  opportunities,
  statuses,
  statusMap,
  onStatusChange,
}: Props) {
  if (opportunities.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3>No opportunities match the filters yet.</h3>
        <p>Broaden filters or reset the search to reveal more backlink wins.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Authority</th>
            <th>Focus</th>
            <th>Cost</th>
            <th>Difficulty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {opportunities.map((item) => {
            const status = statusMap[item.id] ?? "Queued";
            return (
              <tr key={item.id}>
                <td>
                  <div className={styles.platformCell}>
                    <span className={styles.platformName}>{item.name}</span>
                    <p>
                      <strong>Pitch: </strong>
                      {item.pitchAngle}
                    </p>
                    <p>
                      <strong>Anchor: </strong>
                      {item.anchorStrategy}
                    </p>
                    <p>
                      <strong>Tips: </strong>
                      {item.submissionTips}
                    </p>
                  </div>
                </td>
                <td>
                  <span className={styles.daScore}>{item.domainAuthority}</span>
                </td>
                <td>
                  <div className={styles.badgeStack}>
                    <span>{item.category}</span>
                    <span>{item.geoFocus}</span>
                  </div>
                </td>
                <td>
                  <span className={styles.costBadge}>{item.estimatedCost}</span>
                </td>
                <td>
                  <span className={styles.difficultyBadge}>{item.outreachDifficulty}</span>
                </td>
                <td>
                  <div className={styles.actionStack}>
                    <select
                      aria-label={`Update status for ${item.name}`}
                      value={status}
                      onChange={(event) =>
                        onStatusChange(item.id, event.target.value as Status)
                      }
                      className={styles.statusSelect}
                    >
                      {statuses.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                    <span
                      className={styles.statusBullet}
                      style={{ backgroundColor: statusColors[status] }}
                    >
                      {status}
                    </span>
                    <Link href={item.url} target="_blank" rel="noopener noreferrer">
                      Visit submission
                    </Link>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
