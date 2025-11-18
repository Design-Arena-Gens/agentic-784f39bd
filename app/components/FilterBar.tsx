"use client";

import { ChangeEvent } from "react";
import styles from "./filter-bar.module.css";

type FilterState = {
  search: string;
  category: string;
  cost: string;
  difficulty: string;
  region: string;
};

type Props = {
  filters: FilterState;
  onFiltersChange: (next: FilterState) => void;
};

const categories = [
  "All",
  "Foundational Directory",
  "Niche Directory",
  "Thought Leadership",
  "Community",
  "Press & PR",
  "Academic",
];

const costs = ["All", "Free", "Freemium", "Paid"];
const difficulties = ["All", "Easy", "Moderate", "Advanced"];
const regions = ["All", "Global", "MENA", "US", "EU", "Asia"];

export default function FilterBar({ filters, onFiltersChange }: Props) {
  const handleChange = (
    key: keyof FilterState,
    value: string | ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const next =
      typeof value === "string"
        ? value
        : (value.target as HTMLInputElement | HTMLSelectElement).value;
    onFiltersChange({ ...filters, [key]: next });
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.searchBlock}>
        <label htmlFor="search">Opportunity search</label>
        <input
          id="search"
          type="search"
          placeholder="Search by platform, pitch, or anchor strategy"
          value={filters.search}
          onChange={(event) => handleChange("search", event)}
        />
      </div>
      <div className={styles.controls}>
        <div className={styles.control}>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={filters.category}
            onChange={(event) => handleChange("category", event)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.control}>
          <label htmlFor="cost">Cost</label>
          <select
            id="cost"
            value={filters.cost}
            onChange={(event) => handleChange("cost", event)}
          >
            {costs.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.control}>
          <label htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            value={filters.difficulty}
            onChange={(event) => handleChange("difficulty", event)}
          >
            {difficulties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.control}>
          <label htmlFor="region">Region focus</label>
          <select
            id="region"
            value={filters.region}
            onChange={(event) => handleChange("region", event)}
          >
            {regions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
