
import React, { useState } from "react";
import {
  SecondaryPage,
  Subsection,
  Meta,
  Pills
} from "../components/SecondaryPage";

const items = [
  {
    id: "eeg-authentication",
    category: "Research",
    date: "2024 – Present",
    title: "EEG-based Authentication",
    subtitle: "AI Research · EEG Signal Processing · Transformer Models",
    description:
      "Research work on an EEG-based authentication system designed to remain robust under fatigue conditions, using a dual-expert Transformer architecture to model discriminative EEG features."
  },
  {
    id: "reve",
    category: "Web development",
    date: "Group project",
    title: "REVE — Study Group Application",
    subtitle:
      "Frontend Developer · React · TypeScript · Tailwind CSS",
    description:
      "A collaborative study platform with authentication-focused user flows, OTP verification, protected routes, and separate user and admin dashboards.",
    repo: "https://github.com/nafasrezae/Reve"
  }
];

export function Projects() {
  const [filter, setFilter] = useState("All");

  const filters = [
    "All",
    "Research",
    "Web development"
  ];

  const visible =
    filter === "All"
      ? items
      : items.filter(item => item.category === filter);

  return (
    <SecondaryPage
      kicker="Selected work · 03"
      title="Projects"
      lead="A selection of research and development work connecting computational methods, signal analysis, and practical software engineering."
      aside={
        <>
          <Subsection title="Explore by area">
            <div
              className="sub-filter-row"
              aria-label="Filter projects"
            >
              {filters.map(f => (
                <button
                  key={f}
                  type="button"
                  className="sub-filter"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </Subsection>

          <hr className="sub-rule" />

          <Subsection title="Tools & methods">
            <Pills items={[
              "Python",
              "EEG",
              "Transformers",
              "React",
              "TypeScript",
              "Tailwind CSS"
            ]} />
          </Subsection>

          <Subsection title="Code">
            <Meta label="GitHub">
              <a
                href="https://github.com/nafasrezae"
                target="_blank"
                rel="noreferrer"
              >
                github.com/nafasrezae ↗
              </a>
            </Meta>
          </Subsection>
        </>
      }
    >
      <Subsection
        title="Selected projects"
        caption={`${visible.length} ${
          visible.length === 1 ? "project" : "projects"
        } shown`}
      >
        <div className="sub-list">
          {visible.map((item, index) => (
            <a
              className="sub-project-row"
              key={item.id}
              href={
                item.repo ||
                "https://github.com/nafasrezae"
              }
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <p className="sub-entry-side">
                  0{index + 1} · {item.category}
                  <small>{item.date}</small>
                </p>

                <h3 className="sub-entry-title">
                  {item.title}
                </h3>

                <p className="sub-entry-subtitle">
                  {item.subtitle}
                </p>

                <p className="sub-entry-copy">
                  {item.description}
                </p>

                {item.repo && (
                  <span className="sub-inline-link">
                    View repository ↗
                  </span>
                )}
              </div>

              <span
                className="sub-row-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </Subsection>
    </SecondaryPage>
  );
}

export function ProjectDetails({ project }) {
  return (
    <SecondaryPage
      kicker="Project details · 03"
      title={project.title}
      lead={project.description}
      aside={
        <>
          <Subsection title="Technologies">
            <Pills items={project.tags || []} />
          </Subsection>

          <Subsection title="Navigation">
            <a className="sub-inline-link" href="#/projects">
              ← All projects
            </a>
          </Subsection>
        </>
      }
    >
      <Subsection title="Overview">
        <p className="sub-entry-copy">
          {project.overview}
        </p>
      </Subsection>

      <Subsection title="Approach">
        <ol className="sub-bullets">
          {(project.approach || []).map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </Subsection>

      <Subsection title="Project links">
        {project.repo ? (
          <a
            className="sub-inline-link"
            href={project.repo}
            target="_blank"
            rel="noreferrer"
          >
            Repository ↗
          </a>
        ) : (
          <p className="sub-note">
            Project link will be added when available.
          </p>
        )}
      </Subsection>
    </SecondaryPage>
  );
}
