import React from "react";

export function Button({ children, to, onClick, variant = "filled", className = "", type = "button", ...props }) {
  const classes = `action-button action-button--${variant} ${className}`.trim();
  if (to) return <a className={classes} href={"#" + (to.startsWith("/") ? to : "/" + to)} {...props}>{children}</a>;
  return <button className={classes} type={type} onClick={onClick} {...props}>{children}</button>;
}

export function Arrow({ className = "" }) {
  return <svg className={className} aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function PageHeading({ title, description, back, backLabel }) {
  return <div className="page-heading">
    {back && <a className="back-link" href={"#" + back}>← {backLabel}</a>}
    <h1>{title}<span className="blue">.</span></h1>
    {description && <p>{description}</p>}
  </div>;
}

export function Tags({ tags }) {
  return <ul className="tags" aria-label="Technologies">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

export function SectionTitle({ title, link, linkLabel }) {
  return <div className="section-title"><h2>{title}</h2>{link && <a className="inline-link" href={"#" + link}>{linkLabel}<Arrow /></a>}</div>;
}
