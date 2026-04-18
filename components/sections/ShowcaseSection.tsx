"use client";

import { useState } from "react";
import SharedContainer from "@/components/shared/SharedContainer";
import SharedSectionTitle from "@/components/shared/SharedSectionTitle";
import ShowcaseCard from "@/components/sections/ShowcaseCard";
import type { WorkRecord } from "@/lib/portfolio-content";

type ShowcaseSectionProps = {
  works: WorkRecord[];
};

export default function ShowcaseSection({ works }: ShowcaseSectionProps) {
  const tabs = ["All", ...new Set(works.map((work) => work.is_featured_tab).filter(Boolean))];
  const [activeTab, setActiveTab] = useState("All");
  const currentTab = tabs.includes(activeTab) ? activeTab : "All";

  const visibleWorks =
    currentTab === "All"
      ? works
      : works.filter((project) => project.is_featured_tab === currentTab);

  return (
    <SharedContainer as="section" className="py-28 md:py-32" id="work">
      <div className="mb-20 flex flex-col gap-8 md:mb-24 md:flex-row md:items-end md:justify-between">
        <SharedSectionTitle title="FEATURED WORK" />
        <div className="flex flex-wrap gap-6 border-b border-[var(--color-outline-variant)] pb-2 text-[11px] uppercase tracking-[0.24em]">
          {tabs.map((tab) => (
            <button
              className={
                currentTab === tab
                  ? "text-white"
                  : "text-[var(--color-outline)] transition hover:text-white"
              }
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-24">
        {visibleWorks.map((project) => (
          <ShowcaseCard key={project.id} project={project} />
        ))}
      </div>
    </SharedContainer>
  );
}
