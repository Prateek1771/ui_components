import { ReactLenis } from "lenis/react";
import AnimatedImage from "@/components/AnimatedImage";

const projects = [
  { title: "Merkidentiteit", year: "2026", src: "/img1.jpg" },
  { title: "Campagne", year: "2025", src: "/img2.jpg" },
  { title: "Digitaal", year: "2025", src: "/img3.jpg" },
  { title: "Motion", year: "2024", src: "/img4.jpg" },
  { title: "Editorial", year: "2024", src: "/img5.jpg" },
  { title: "Verpakking", year: "2023", src: "/img6.jpg" },
];

export default function Gallery() {
  return (
    <>
      <ReactLenis root />
      <section className="gallery-head">
        <p className="eyebrow">Projecten</p>
        <h1>Werk waar we trots op zijn</h1>
      </section>

      <section className="gallery">
        {projects.map((project, i) => (
          <article className="project" key={project.title}>
            <AnimatedImage src={project.src} strips={14} />
            <div className="project-meta">
              <span>{project.title}</span>
              <span>{project.year}</span>
            </div>
            <span className="project-index">
              {String(i + 1).padStart(2, "0")}
            </span>
          </article>
        ))}
      </section>

      <section className="outro">
        <h1>Outro</h1>
      </section>
    </>
  );
}
