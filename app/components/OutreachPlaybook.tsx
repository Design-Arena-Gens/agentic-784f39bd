"use client";

import styles from "./outreach-playbook.module.css";

const phases = [
  {
    title: "Calibration",
    subtitle: "Day 0-2",
    actions: [
      "Audit existing backlinks and anchor text mix.",
      "Collect fresh testimonials and user proof for outreach material.",
      "Curate asset folder: press kit, founder bio, brand guidelines.",
    ],
  },
  {
    title: "Activation",
    subtitle: "Day 3-7",
    actions: [
      "Ship all foundational directory listings with consistent NAP.",
      "Launch at least one community-driven story (LinkedIn or Medium).",
      "Queue quick win outreach emails with personalized value hook.",
    ],
  },
  {
    title: "Momentum",
    subtitle: "Day 8-21",
    actions: [
      "Pitch two long-form thought leadership pieces to tier-1 publications.",
      "Secure minimum one podcast or webinar slot targeting Islamic educators.",
      "Track backlink indexing and submit to Search Console.",
    ],
  },
  {
    title: "Compounding",
    subtitle: "Day 22+",
    actions: [
      "Reposition top-performing content into guest post syndication.",
      "Run quarterly PR sprints for new feature releases or milestones.",
      "Expand to meta listings (app stores, comparison sites, curated newsletters).",
    ],
  },
];

export default function OutreachPlaybook() {
  return (
    <section className={styles.wrapper}>
      <header className={styles.sectionHeader}>
        <span>Execution rhythm</span>
        <h2>Outreach playbook</h2>
      </header>
      <ol className={styles.phaseList}>
        {phases.map((phase) => (
          <li key={phase.title}>
            <div className={styles.phaseHeader}>
              <strong>{phase.title}</strong>
              <span>{phase.subtitle}</span>
            </div>
            <ul className={styles.actionList}>
              {phase.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
