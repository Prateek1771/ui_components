"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedImage({ src, strips = 20 }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const stripElements = containerRef.current.querySelectorAll(".strip");
      const stripWidth = 100 / strips;
      const overlap = 0.1;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "top 30%",
          scrub: true,
        },
      });

      stripElements.forEach((strip, i) => {
        const clipLeft = Math.max(i * stripWidth - overlap, 0);
        const clipRight = Math.max((strips - i - 1) * stripWidth - overlap, 0);

        const collapsedLeft = i * stripWidth;
        const collapsedRight = 100 - collapsedLeft;

        tl.fromTo(
          strip,
          {
            clipPath: `inset(0% ${collapsedRight}% 0% ${collapsedLeft}%)`,
          },
          {
            clipPath: `inset(0% ${clipRight}% 0% ${clipLeft}%)`,
            ease: "none",
            duration: 1,
          },
          i * 0.1
        );
      });

      tl.fromTo(
        stripElements,
        { scale: 1.5 },
        { scale: 1, ease: "none", duration: tl.duration() },
        0
      );
    },
    { scope: containerRef }
  );

  return (
    <div className="img" ref={containerRef}>
      {Array.from({ length: strips }).map((_, i) => {
        const stripWidth = 100 / strips;
        const collapsedLeft = i * stripWidth;
        const collapsedRight = 100 - collapsedLeft;

        return (
          <img
            key={i}
            src={src}
            alt=""
            className="strip"
            style={{
              clipPath: `inset(0% ${collapsedRight}% 0% ${collapsedLeft}%)`,
              zIndex: strips - i,
            }}
          />
        );
      })}
    </div>
  );
}
