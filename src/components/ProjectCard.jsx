import React from "react";
import { Arrow, Tags } from "./UI";

export default function ProjectCard({ project }) {
  return <a className="project-card" href={"#/projects/" + project.id}>
    <div className="project-card-top"><span className="category">{project.category}</span><Arrow /></div>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <Tags tags={project.tags} />
  </a>;
}
