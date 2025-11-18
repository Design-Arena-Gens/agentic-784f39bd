"use client";

import { useMemo, useState } from "react";
import { LinkOpportunity } from "@/data/opportunities";
import { usePersistentState } from "@/lib/usePersistentState";
import FilterBar from "./FilterBar";
import MetricsOverview from "./MetricsOverview";
import OpportunityTable from "./OpportunityTable";
import OutreachPlaybook from "./OutreachPlaybook";
import PriorityCanvas from "./PriorityCanvas";
import QuickWins from "./QuickWins";
import styles from "./planner.module.css";

type Status = "Queued" | "In Progress" | "Live";

type PlannerProps = {
  opportunities: LinkOpportunity[];
};

type FilterState = {
  search: string;
  category: string;
  cost: string;
  difficulty: string;
  region: string;
};

const defaultFilters: FilterState = {
  search: "",
  category: "All",
  cost: "All",
  difficulty: "All",
  region: "All",
};

const STATUS_PIPELINE: Status[] = ["Queued", "In Progress", "Live"];

export default function Planner({ opportunities }: PlannerProps) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [statusMap, setStatusMap] = usePersistentState<Record<string, Status>>(
    "islambuddy-link-status",
    {}
  );

  const filtered = useMemo(() => {
    return opportunities.filter((item) => {
      if (
        filters.search &&
        ![
          item.name,
          item.pitchAngle,
          item.anchorStrategy,
          item.submissionTips,
          item.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(filters.search.toLowerCase())
      ) {
        return false;
      }
      if (filters.category !== "All" && item.category !== filters.category) {
        return false;
      }
      if (filters.cost !== "All" && item.estimatedCost !== filters.cost) {
        return false;
      }
      if (filters.difficulty !== "All" && item.outreachDifficulty !== filters.difficulty) {
        return false;
      }
      if (filters.region !== "All" && item.geoFocus !== filters.region) {
        return false;
      }
      return true;
    });
  }, [filters, opportunities]);

  const statusCounts = useMemo(() => {
    const counts: Record<Status, number> = {
      Queued: 0,
      "In Progress": 0,
      Live: 0,
    };
    opportunities.forEach((item) => {
      const state = statusMap[item.id] ?? "Queued";
      counts[state] += 1;
    });
    return {
      counts,
      completionRate:
        opportunities.length === 0
          ? 0
          : Math.round((counts["Live"] / opportunities.length) * 100),
    };
  }, [opportunities, statusMap]);

  const updateStatus = (id: string, status: Status) => {
    setStatusMap((prev) => ({ ...prev, [id]: status }));
  };

  const resetProgress = () => {
    setStatusMap({});
  };

  return (
    <main className={styles.wrapper}>
      <section className={styles.hero}>
        <div>
          <span className={styles.tag}>IslamBuddy Backlink Mission Control</span>
          <h1>Operational playbook for high-authority backlinks</h1>
          <p>
            Activate, prioritize, and track outreach that lifts IslamBuddy.net into
            premium search visibility. Filter opportunities, align messaging, and ship
            links fast.
          </p>
        </div>
        <div className={styles.heroPanel}>
          <h2>Live Scorecard</h2>
          <MetricsOverview
            total={opportunities.length}
            completionRate={statusCounts.completionRate}
            pipeline={STATUS_PIPELINE.map((status) => ({
              label: status,
              value: statusCounts.counts[status],
            }))}
            onReset={resetProgress}
          />
        </div>
      </section>

      <FilterBar filters={filters} onFiltersChange={(next) => setFilters(next)} />

      <section className={styles.grid}>
        <div className={styles.primaryColumn}>
          <OpportunityTable
            opportunities={filtered}
            statusMap={statusMap}
            onStatusChange={updateStatus}
            statuses={STATUS_PIPELINE}
          />
        </div>
        <aside className={styles.sideColumn}>
          <QuickWins	opportunities={opportunities} statusMap={statusMap} />
          <PriorityCanvas opportunities={filtered} />
          <OutreachPlaybook />
        </aside>
      </section>
    </main>
  );
}
