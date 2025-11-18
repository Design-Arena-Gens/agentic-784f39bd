"use client";

import styles from "./metrics-overview.module.css";

type PipelineItem = {
  label: string;
  value: number;
};

type Props = {
  total: number;
  completionRate: number;
  pipeline: PipelineItem[];
  onReset: () => void;
};

export default function MetricsOverview({
  total,
  completionRate,
  pipeline,
  onReset,
}: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.metricBlock}>
        <span className={styles.label}>Total opportunities</span>
        <span className={styles.primaryValue}>{total}</span>
      </div>
      <div className={styles.metricBlock}>
        <span className={styles.label}>Live completion</span>
        <span className={styles.primaryValue}>{completionRate}%</span>
        <div className={styles.progressBar}>
          <div style={{ width: `${completionRate}%` }} />
        </div>
      </div>
      <div className={styles.pipeline}>
        {pipeline.map((item) => (
          <div key={item.label} className={styles.pipelineItem}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
      <button className={styles.resetButton} type="button" onClick={onReset}>
        Reset progress tracking
      </button>
    </div>
  );
}
