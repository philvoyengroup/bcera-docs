"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import DocsShell from "@/components/layout/DocsShell";
import "./docs-home.css";

const DOCS = [
  {
    title: "Company Information",
    href: "/company-info",
    description: "Learn about BC ERA — mission, journey, vision, projects, and goals.",
    keywords: ["company", "about", "mission", "vision", "projects", "bc era"],
  },
  {
    title: "White Paper",
    href: "/whitepaper",
    description: "BC ERA white paper — the Blockchain Commerce ERA framework and platform vision.",
    keywords: ["whitepaper", "white paper", "architecture", "governance", "bc cart", "blockchain commerce era"],
  },
  {
    title: "Tokenomics",
    href: "/tokenomics",
    description: "BC ERA Tokenomics — utility, distribution, vesting, and ecosystem alignment.",
    keywords: ["tokenomics", "token", "distribution", "vesting", "staking", "defi", "bc era token"],
  },
  {
    title: "Roadmap",
    href: "/roadmap",
    description: "Phased rollout plan for BC Cart and ecosystem expansion.",
    keywords: ["roadmap", "phases", "timeline", "launch", "expansion", "ai", "iot"],
  },
  {
    title: "Pitch Deck",
    href: "/pitch-deck",
    description: "A concise overview of BC ERA for partners and stakeholders.",
    keywords: ["pitch", "deck", "presentation", "partners", "investors"],
  },
];

export default function DocsHub() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOCS;

    return DOCS.map((doc) => {
      const hayTitle = doc.title.toLowerCase();
      const hayDesc = doc.description.toLowerCase();
      const hayKeys = doc.keywords.join(" ").toLowerCase();

      let score = 0;
      if (hayTitle.includes(q)) score += 5;
      if (hayDesc.includes(q)) score += 3;
      if (hayKeys.includes(q)) score += 2;
      if (hayTitle.startsWith(q)) score += 3;

      return { doc, score };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title))
      .map((item) => item.doc);
  }, [query]);

  const topHref = results[0] && results[0].href;

  return (
    <DocsShell>
      <main className="docs-home">
        <section className="docs-home__container">
          <header className="docs-home__header">
            <h1 className="docs-home__title">BC ERA</h1>
            <p className="docs-home__subtitle">Docs</p>
          </header>

          <div className="docs-search">
            <div className="docs-search__input-wrap">
              <span className="docs-search__icon">
                <SearchIcon />
              </span>

              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && topHref) {
                    window.location.href = topHref;
                  }
                  if (e.key === "Escape") {
                    setQuery("");
                  }
                }}
                placeholder="Search"
                className="docs-search__input"
              />
            </div>

            <div className="docs-search__tip">
              Tip: press <span>Enter</span> to open the top result.
            </div>
          </div>

          <div className="docs-list">
            {results.length === 0 ? (
              <div className="docs-list__empty">
                No results for <strong>“{query.trim()}”</strong>.
              </div>
            ) : (
              results.map((doc) => (
                <Link key={doc.href} href={doc.href} className="docs-card">
                  <div className="docs-card__content">
                    <div>
                      <div className="docs-card__title">{doc.title}</div>
                      <div className="docs-card__description">{doc.description}</div>
                    </div>

                    <span className="docs-card__arrow">
                      <ArrowRightMini />
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>
      </main>
    </DocsShell>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function ArrowRightMini() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}