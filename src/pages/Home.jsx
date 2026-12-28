import React from "react";
import { profile, interests } from "../profile";
import { Button } from "../components/UI";
import LayeredArtwork from "../components/LayeredArtwork";

export default function Home() {
  return <main className="container-shell main-content home-page">
    <section className="hero">
      <LayeredArtwork />
      <div className="hero-content">
        <p className="kicker">{profile.status}</p>
        <h1><span className="hero-name">{profile.name}</span><span className="blue"></span></h1>
        <p className="hero-description">{profile.bio}</p>
        <div className="hero-actions">
          <Button to="/cv">View CV</Button>
          <Button to="/research" variant="outlined">Research interests</Button>
        </div>
      </div>
    </section>
    <section className="home-bottom">
      <div><p className="focus-label">Academic focus</p><p className="focus-text">Exploring data, algorithms &amp; the ideas behind them.</p></div>
      <div className="interest-list">
        {interests.map(interest => <a key={interest.title} href="#/research">{interest.title}</a>)}
      </div>
    </section>
  </main>;
}
