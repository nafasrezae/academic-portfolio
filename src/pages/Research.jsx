
import React from "react";
import {
  SecondaryPage,
  Subsection,
  Meta,
  Pills,
  Entry
} from "../components/SecondaryPage";

export default function Research() {
  return (
    <SecondaryPage
      kicker="Academic profile · 02"
      title="Research Interests"
      lead="I’m interested in using computational methods to study complex signals, identify meaningful patterns, and better understand the systems behind the data."
      aside={
        <>
          <Subsection title="Areas of interest">
            <Pills items={[
              "EEG Signals",
              "Signal Processing",
              "Machine Learning",
              "Neural Data",
              "Feature Learning",
              "Statistical Modeling"
            ]} />
          </Subsection>

          <hr className="sub-rule" />

          <Subsection title="Methods">
            <div className="sub-meta-list">
              <Meta label="Signal analysis">
                Time-series analysis, preprocessing, feature extraction
              </Meta>

              <Meta label="Learning methods">
                Transformer architectures, machine learning
              </Meta>

              <Meta label="Research direction">
                Computational approaches to understanding brain activity
              </Meta>
            </div>
          </Subsection>
        </>
      }
    >
      <Subsection title="Current research">
        <div className="sub-timeline">
          <Entry
            date="Feb 2024 – Present"
            title="EEG-based Authentication"
            subtitle="AI Research Intern · Babol Noshirvani University of Technology"
          >
            <p className="sub-entry-copy">
              Working on an EEG-based authentication system
              with a focus on maintaining reliable identity
              verification under fatigue conditions.
            </p>

            <ul className="sub-bullets">
              <li>
                Exploring discriminative information in EEG
                signals for identity verification.
              </li>
              <li>
                Developing a dual-expert Transformer architecture
                for EEG feature representation and modeling.
              </li>
            </ul>
          </Entry>
        </div>
      </Subsection>

      <Subsection title="Questions I’m interested in">
        <div className="sub-list">
          <Entry
            date="01"
            title="What can signals reveal?"
          >
            <p className="sub-entry-copy">
              How can careful signal processing help separate
              meaningful patterns from noise and variation
              in complex biological data?
            </p>
          </Entry>

          <Entry
            date="02"
            title="How should models learn?"
          >
            <p className="sub-entry-copy">
              How can machine learning architectures represent
              individual differences and remain robust across
              changing conditions?
            </p>
          </Entry>

          <Entry
            date="03"
            title="How do we interpret results?"
          >
            <p className="sub-entry-copy">
              How can computational models support reliable,
              interpretable conclusions about the systems
              that generate the data?
            </p>
          </Entry>
        </div>
      </Subsection>
    </SecondaryPage>
  );
}
