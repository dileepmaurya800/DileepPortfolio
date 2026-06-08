"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FxText } from "./Reveal";

/**
 * Hero section. The mountain gif sits behind the copy and reacts to the
 * pointer: moving the mouse left/right (and up/down) shifts the gif in the
 * same direction for a parallax/peek effect. Falls back to a subtle
 * device-orientation tilt is not added to keep things simple and robust.
 */
export default function Hero() {
  const bgRef = useRef(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf;

    const MAX = 28; // px of travel

    const onMove = (e) => {
      // -1 .. 1 relative to viewport centre
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx * MAX;
      targetY = ny * (MAX * 0.5);
    };

    const loop = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      bg.style.transform = `translate3d(${curX}px, ${curY}px, 0) scale(1.08)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    loop();

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" ref={bgRef} aria-hidden="true">
        <Image
          src="/hero-gif.gif"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="hero-container hero-content">
        <p className="hero-eyebrow">Where Markets Connect with Precision.</p>
        <h1 className="heading-hero hero-title">
          <FxText text="Powering Global Trade." stagger={90} />
        </h1>
        <p className="hero-sectors">
          Oil &amp; Gas &nbsp;·&nbsp; Industrial Goods &nbsp;·&nbsp; Energy
          &nbsp;·&nbsp; FMCG
        </p>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="line" />
        Scroll
      </div>
    </section>
  );
}
