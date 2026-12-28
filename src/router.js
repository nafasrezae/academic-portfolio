import { useState, useEffect } from "react";

export const routes = [
  { path: "/", label: "Home" },
  { path: "/cv", label: "CV" },
  { path: "/research", label: "Research" },
  { path: "/projects", label: "Projects" },
  { path: "/blog", label: "Blog" },
  { path: "/contact", label: "Contact" },
];

export const href = (path) => "#" + path;
export const go = (path) => { window.location.hash = path; };

function readPath() {
  const clean = window.location.hash.slice(1).split("?")[0];
  return clean.startsWith("/") ? clean : "/";
}

export function useRoute() {
  const [path, setPath] = useState(readPath);
  useEffect(() => {
    const handle = () => {
      setPath(readPath());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", handle);
    return () => window.removeEventListener("hashchange", handle);
  }, []);
  return path;
}
