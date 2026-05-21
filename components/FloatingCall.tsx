"use client";

import { useEffect, useRef } from "react";

export function FloatingCall() {
  const fabRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const fab = fabRef.current;
    const hero = document.getElementById("hero");
    const foot = document.querySelector("footer.foot");
    if (!fab || !hero) return;

    let heroVisible = true;
    let footVisible = false;
    const update = () => {
      if (heroVisible || footVisible) fab.classList.remove("show");
      else fab.classList.add("show");
    };

    const heroIo = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    heroIo.observe(hero);

    let footIo: IntersectionObserver | null = null;
    if (foot) {
      footIo = new IntersectionObserver(
        (entries) => {
          footVisible = entries[0].isIntersecting;
          update();
        },
        { threshold: 0.05 },
      );
      footIo.observe(foot);
    }

    return () => {
      heroIo.disconnect();
      footIo?.disconnect();
    };
  }, []);

  return (
    <a href="tel:7633160990" className="fab" id="fab" ref={fabRef}>
      ☎ &nbsp;Call to Order
    </a>
  );
}
