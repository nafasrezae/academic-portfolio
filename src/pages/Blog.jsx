
import React from "react";
import {
  SecondaryPage,
  Subsection,
  Meta,
  Pills
} from "../components/SecondaryPage";

export function Blog() {
  return (
    <SecondaryPage
      kicker="Notes & writing · 04"
      title="Journal"
      lead="A place for research notes, technical explorations, and reflections as I learn more about data, signals, and computational methods."
      aside={
        <>
          <Subsection title="Topics">
            <Pills items={[
              "EEG & Signal Processing",
              "Machine Learning",
              "Data Science",
              "Computer Engineering"
            ]} />
          </Subsection>

          <hr className="sub-rule" />

          <Subsection title="Writing focus">
            <div className="sub-meta-list">
              <Meta label="Research notes">
                Methods, experiments, and ideas from ongoing work.
              </Meta>

              <Meta label="Learning log">
                Concepts and tools I’m exploring along the way.
              </Meta>
            </div>
          </Subsection>
        </>
      }
    >
      <Subsection title="Recent writing">
        <div className="sub-empty">
          <p className="sub-entry-side">
            IN PROGRESS · 2026
          </p>

          <h3 className="sub-entry-title">
            The first notes are taking shape.
          </h3>

          <p className="sub-entry-copy">
            I’m currently preparing a few pieces on EEG signal
            analysis, machine learning, and lessons from research
            and development projects. I’ll publish them here
            as they’re ready.
          </p>
        </div>
      </Subsection>
    </SecondaryPage>
  );
}

export function BlogDetails({ post }) {
  return (
    <SecondaryPage
      kicker="Journal · 04"
      title={post.title}
      lead={post.excerpt}
      aside={
        <Subsection title="Back to journal">
          <a className="sub-inline-link" href="#/blog">
            ← All notes
          </a>
        </Subsection>
      }
    >
      <Subsection title={post.category || "Article"}>
        <div className="sub-list">
          {(post.body || []).map((paragraph, i) => (
            <p
              className="sub-entry-copy"
              style={{ marginBottom: 16 }}
              key={i}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Subsection>
    </SecondaryPage>
  );
}
