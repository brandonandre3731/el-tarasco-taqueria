"use client";

import { useEffect, useRef } from "react";

export function Story() {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="story" id="story" data-screen-label="02 Story">
      <div className="story-grid">
        <div className="story-col-left">
          <div className="section-num">N°02 / Our Story</div>
          <h2>
            Rooted in <em>tradition.</em>
          </h2>
        </div>
        <div className="story-body reveal" ref={bodyRef}>
          <p>
            <span className="drop">R</span>ooted in tradition and inspired by the flavors of Mexico,
            we&apos;re bringing <em>sabor auténtico</em> to the table. Handcrafted recipes, bold
            flavors, and a passion for quality come together in every bite.
          </p>
          <p>
            Our kitchen wakes up before the sun does — masa pressed by hand, salsas charred over
            open flame, carnitas turning slow until the edges crackle. Nothing here arrives in a
            box. Nothing here tastes like it could.
          </p>
          <p>
            We are a family, in a small Minnesota town, cooking the food we grew up on for the
            neighbors who keep showing up. That&apos;s the whole story. <em>Bienvenidos.</em>
          </p>

          <div className="story-stats">
            <div>
              <div className="stat-num">
                <em>100%</em>
              </div>
              <div className="stat-label">Made from scratch</div>
            </div>
            <div>
              <div className="stat-num">2026</div>
              <div className="stat-label">Year we opened</div>
            </div>
            <div>
              <div className="stat-num">
                <em>1</em> kitchen
              </div>
              <div className="stat-label">No shortcuts</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
