import React from "react";
import { profile } from "../profile";

/**
 * The same image is rendered in two perfectly aligned layers.
 * Base layer: fades into the paper behind the text.
 * Foreground: a small clipped patch of the head, drawn over the heading.
 * The original WebP is unchanged; the duplicate is hidden from assistive tech.
 */
export default function LayeredArtwork() {
  return <>
    <figure className="hero-art hero-art-back">
      <img src={profile.artwork} alt={profile.artworkAlt} width="736" height="1104" decoding="async" fetchPriority="high"/>
    </figure>
    <div className="hero-art hero-art-front" aria-hidden="true">
      <img src={profile.artwork} alt="" width="736" height="1104" decoding="async"/>
    </div>
  </>;
}
