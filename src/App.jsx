import React, { useEffect } from "react";
import { profile, projects, posts } from "./profile";
import { useRoute } from "./router";
import { Header, Footer } from "./components/Layout";
import { Button, PageHeading } from "./components/UI";
import Home from "./pages/Home";
import CV from "./pages/CV";
import Research from "./pages/Research";
import Contact from "./pages/Contact";
import { Projects, ProjectDetails } from "./pages/Projects";
import { Blog, BlogDetails } from "./pages/Blog";

function resolve(path) {
  switch (path) {
    case "/": return {title:"Home", element:<Home/>};
    case "/cv": return {title:"CV", element:<CV/>};
    case "/research": return {title:"Research", element:<Research/>};
    case "/projects": return {title:"Projects", element:<Projects/>};
    case "/blog": return {title:"Blog", element:<Blog/>};
    case "/contact": return {title:"Contact", element:<Contact/>};
    default: {
      const match = projects.find(p => path === "/projects/" + p.id);
      if (match) return {title:match.title, element:<ProjectDetails project={match}/>};
      const post = posts.find(p => path === "/blog/" + p.id);
      if (post) return {title:post.title, element:<BlogDetails post={post}/>};
      return {title:"Not found", element:<main className="container-shell inner-page"><PageHeading title="Page not found" description="This page doesn’t exist."/><Button to="/">Back home</Button></main>};
    }
  }
}
export default function App() {
  const path = useRoute();
  const page = resolve(path);
  useEffect(() => { document.title = page.title + " — " + profile.name; }, [page.title]);
  return <div className="site min-h-screen flex flex-col"><Header path={path}/><div className="flex-1" key={path}>{page.element}</div><Footer/></div>;
}
