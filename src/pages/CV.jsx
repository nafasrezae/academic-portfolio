
import React from "react";
import { profile } from "../profile";
import {
  SecondaryPage,
  Subsection,
  Meta,
  Pills,
  Entry
} from "../components/SecondaryPage";

const email = "rezaeinafas99@gmail.com";
const github = "https://github.com/nafasrezae";
const linkedin = "https://www.linkedin.com/in/nafas-rezaei";

export default function CV() {
  return (
    <SecondaryPage
      kicker="Academic profile · 01"
      title="Curriculum Vitae"
      lead={`${profile.name} · Computer Engineering student with hands-on research experience in EEG signal processing and machine learning, alongside collaborative frontend development work.`}
      aside={
        <>
          <Subsection title="Contacts">
            <div className="sub-meta-list">
              <Meta label="E-mail">
                <a href={`mailto:${email}`}>{email}</a>
              </Meta>

              <Meta label="Location">
                Babol, Mazandaran, Iran
              </Meta>

              <Meta label="GitHub">
                <a href={github} target="_blank" rel="noreferrer">
                  github.com/nafasrezae ↗
                </a>
              </Meta>

              <Meta label="LinkedIn">
                <a href={linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/nafas-rezaei ↗
                </a>
              </Meta>
            </div>
          </Subsection>

          <hr className="sub-rule" />

          <Subsection title="AI & Data">
            <Pills items={[
              "Python",
              "Machine Learning",
              "EEG Signal Processing",
              "Data Processing",
              "Transformer Models"
            ]} />
          </Subsection>

          <Subsection title="Web Development">
            <Pills items={[
              "HTML",
              "CSS",
              "React",
              "TypeScript",
              "Tailwind CSS"
            ]} />
          </Subsection>

          <Subsection title="Research themes">
            <Pills items={[
              "Neural Signals",
              "Feature Extraction",
              "Authentication",
              "Deep Learning"
            ]} />
          </Subsection>
        </>
      }
    >
      <Subsection title="Education">
        <div className="sub-list">
          <Entry
            date="Expected 2027"
            title="B.Sc. in Computer Engineering"
            subtitle="Babol Noshirvani University of Technology"
          >
            <p className="sub-entry-copy">
              Babol, Mazandaran, Iran
            </p>
          </Entry>
        </div>
      </Subsection>

      <Subsection title="Experience">
        <div className="sub-timeline">
          <Entry
            date="Feb 2024 – Present"
            title="AI Research Intern"
            subtitle="Supervised by Dr. Hesam Omranpour · Babol, Iran"
          >
            <ul className="sub-bullets">
              <li>
                Contribute to an EEG-based authentication system
                designed to remain robust under fatigue conditions.
              </li>
              <li>
                Design and implement a dual-expert Transformer
                architecture to extract and model discriminative
                EEG features for identity verification.
              </li>
            </ul>
          </Entry>
        </div>
      </Subsection>

      <Subsection title="Selected project">
        <div className="sub-timeline">
          <Entry
            date="Group project"
            title="REVE — Study Group Application"
            subtitle="Frontend Developer · React, TypeScript, Tailwind CSS"
          >
            <ul className="sub-bullets">
              <li>
                Built the frontend for a collaborative study platform
                using a component-driven React architecture and
                Tailwind CSS design system.
              </li>
              <li>
                Implemented OTP verification, protected routes,
                user and admin dashboards, and reusable interface
                components.
              </li>
            </ul>

            <a
              className="sub-inline-link"
              href="https://github.com/nafasrezae/Reve"
              target="_blank"
              rel="noreferrer"
            >
              View project on GitHub ↗
            </a>
          </Entry>
        </div>
      </Subsection>

      <div className="sub-actions">
        <button
          className="sub-print"
          type="button"
          onClick={() => window.print()}
        >
          Print / Save as PDF ↗
        </button>
      </div>
    </SecondaryPage>
  );
}
