
import React, { useState } from "react";
import {
  SecondaryPage,
  Subsection,
  Meta
} from "../components/SecondaryPage";

const email = "rezaeinafas99@gmail.com";

const links = [
  {
    label: "GitHub",
    handle: "github.com/nafasrezae",
    url: "https://github.com/nafasrezae",
    mark: "GH"
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/nafas-rezaei",
    url: "https://www.linkedin.com/in/nafas-rezaei",
    mark: "in"
  }
];

export default function Contact() {
  const [notice, setNotice] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Email address copied.");
    } catch {
      setNotice("Please copy the email address manually.");
    }
  }

  return (
    <SecondaryPage
      kicker="Get in touch · 05"
      title="Contact"
      lead="I’m happy to connect about research, graduate study, and collaborative projects in data science, signal processing, and software development."
      aside={
        <Subsection title="Contact details">
          <div className="sub-meta-list">
            <Meta label="Email">
              <a href={`mailto:${email}`}>{email}</a>
            </Meta>

            <Meta label="Location">
              Babol, Mazandaran, Iran
            </Meta>
          </div>

          <div className="sub-actions">
            <a
              className="sub-button"
              href={`mailto:${email}`}
            >
              Send an email ↗
            </a>

            <button
              type="button"
              className="sub-button"
              onClick={copyEmail}
            >
              Copy address
            </button>
          </div>

          <p
            className="sub-note"
            role="status"
            aria-live="polite"
          >
            {notice}
          </p>
        </Subsection>
      }
    >
      <Subsection title="Find me online">
        <div className="sub-list">
          {links.map(link => (
            <a
              className="sub-project-row"
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <p className="sub-entry-side">
                  {link.label}
                </p>

                <h3 className="sub-entry-title">
                  {link.handle}
                </h3>

                <p className="sub-entry-copy">
                  Professional profile and selected work.
                </p>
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

      <Subsection title="What I’m open to">
        <div className="sub-timeline">
          <article className="sub-entry">
            <div className="sub-entry-side">01</div>

            <div className="sub-entry-body">
              <h3 className="sub-entry-title">
                Research conversations
              </h3>

              <p className="sub-entry-copy">
                Especially around EEG signals, machine learning,
                and computational approaches to understanding
                complex data.
              </p>
            </div>
          </article>

          <article className="sub-entry">
            <div className="sub-entry-side">02</div>

            <div className="sub-entry-body">
              <h3 className="sub-entry-title">
                Academic opportunities
              </h3>

              <p className="sub-entry-copy">
                Graduate study, research collaboration,
                and opportunities to learn from
                interdisciplinary teams.
              </p>
            </div>
          </article>
        </div>
      </Subsection>
    </SecondaryPage>
  );
}
