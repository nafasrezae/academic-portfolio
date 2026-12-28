
import React from "react";
import "./secondary-pages.css";

export function SecondaryPage({
  kicker,
  title,
  lead,
  aside,
  children,
  className = "",
}) {
  return (
    <main className={`subpage ${className}`}>
      <header className="subpage-head">
        {kicker && <p className="subpage-kicker">{kicker}</p>}

        <h1 className="subpage-title">
          {title}<span>.</span>
        </h1>

        {lead && <p className="subpage-lead">{lead}</p>}
      </header>

      <div className="subpage-layout">
        <aside className="subpage-aside">
          {aside}
        </aside>

        <div className="subpage-main">
          {children}
        </div>
      </div>
    </main>
  );
}

export function Subsection({ title, caption, children }) {
  return (
    <section className="subsection">
      <h2 className="subsection-title">{title}</h2>

      {caption && (
        <p className="subsection-caption">{caption}</p>
      )}

      {children}
    </section>
  );
}

export function Meta({ label, children }) {
  return (
    <div className="sub-meta-item">
      <span className="sub-meta-label">{label}</span>
      <div className="sub-meta-value">{children}</div>
    </div>
  );
}

export function Pills({ items }) {
  return (
    <ul className="sub-pill-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Entry({
  date,
  note,
  title,
  subtitle,
  children,
}) {
  return (
    <article className="sub-entry">
      <div className="sub-entry-side">
        {date}
        {note && <small>{note}</small>}
      </div>

      <div className="sub-entry-body">
        {title && (
          <h3 className="sub-entry-title">{title}</h3>
        )}

        {subtitle && (
          <p className="sub-entry-subtitle">{subtitle}</p>
        )}

        {children}
      </div>
    </article>
  );
}
