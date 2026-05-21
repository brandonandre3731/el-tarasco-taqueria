"use client";

import { useEffect, useRef } from "react";
import { PapelPicado } from "./PapelPicado";

export function Hero() {
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logoRef.current;
    if (!el) return;
    let ticking = false;
    const onMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 12;
        const y = (e.clientY / window.innerHeight - 0.5) * 12;
        el.style.setProperty("--px", `${x}px`);
        el.style.setProperty("--py", `${y}px`);
        el.style.setProperty("--py-shift", `${y * 0.3}px`);
        ticking = false;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="hero" id="hero" data-screen-label="01 Hero">
      <div className="hero-bg" />
      <div className="hero-grain" />

      <PapelPicado />

      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="dot" />
            Now Open · Anoka, Minnesota
          </div>

          <h1 className="sabor">
            Sabor
            <span className="autentico">auténtico.</span>
          </h1>

          <p className="hero-tagline">
            Handcrafted recipes, bold flavors, a passion for quality — rooted in tradition, brought
            to your table on East River Road.
          </p>

          <div className="hero-ctas">
            <a href="tel:7633160990" className="btn-call">
              ☎ Call to Order <span className="num">(763) 316-0990</span>
            </a>
            <a href="#menu" className="btn-ghost">
              See the Menu →
            </a>
          </div>
        </div>

        <div className="hero-right" ref={logoRef} id="logoBadge">
          <div className="flag-stripe left">
            <span />
            <span />
            <span />
          </div>
          <div className="flag-stripe right">
            <span />
            <span />
            <span />
          </div>

          <div className="hero-photo">
            <div className="photo-inner" />
            <div className="photo-label">[ Carne Asada · House Specialty ]</div>

            <svg className="hero-stamp" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path
                  id="stampCircle"
                  d="M 100 100 m -80 0 a 80 80 0 1 1 160 0 a 80 80 0 1 1 -160 0"
                />
              </defs>
              <circle cx="100" cy="100" r="96" fill="#1a1410" />
              <circle cx="100" cy="100" r="92" fill="none" stroke="#E8B23C" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="#E8B23C" strokeWidth="1" />
              <circle cx="100" cy="100" r="6" fill="#E8642C" />
              <text
                fill="#E8B23C"
                fontFamily="var(--font-slab)"
                fontSize="13"
                letterSpacing="3"
              >
                <textPath href="#stampCircle">
                  ★ EST. 2026 · ANOKA, MN · SABOR AUTÉNTICO · EST. 2026 · ANOKA, MN ·{" "}
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div className="hero-meta">
        <div>
          <span className="label">Address</span>
          <span className="val">506 E. River Rd, Anoka MN</span>
        </div>
        <div>
          <span className="label">Hours</span>
          <span className="val">Tue–Sat 10–8 · Sun 10–7</span>
        </div>
        <div>
          <span className="label">Reservations</span>
          <span className="val">Walk-in & call ahead</span>
        </div>
      </div>
    </section>
  );
}
