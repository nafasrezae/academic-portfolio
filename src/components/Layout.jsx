import React, { useEffect, useState } from "react";
import { profile } from "../profile";
import { routes } from "../router";

export function Header({ path }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  return <header className="header container-shell">
    <a className="identity" href="#/" aria-label="Portfolio home">
      <span className="logo-crop" aria-hidden="true"><img
        src={`${import.meta.env.BASE_URL}octopus-logo.png`}
        alt="Narjes Rezaei Logo"
        className="site-logo"
      /></span>
      <span><strong>{profile.name}</strong><small>Academic portfolio</small></span>
    </a>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(o => !o)}>{open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "×" : "☰"}</span></button>
    <nav id="primary-nav" className={open ? "nav is-open" : "nav"} aria-label="Primary">
      {routes.map(route => {
        const active = route.path === "/" ? path === "/" : path === route.path || path.startsWith(route.path + "/");
        return <a key={route.path} href={"#" + route.path} aria-current={active ? "page" : undefined} className={active ? "active" : ""}>{route.label}</a>;
      })}
    </nav>
  </header>;
}

export function Footer() {
  return <footer className="footer container-shell">
    <div><strong>{profile.name}</strong><p>Computer Engineering · Data Science</p></div>
    <a href="#/contact" className="inline-link">Get in touch</a>
    <span>© {new Date().getFullYear()}</span>
  </footer>;
}
