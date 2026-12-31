import { ReactLenis } from "lenis/react";
import AnimatedImage from "@/components/AnimatedImage";

export default function Home() {
  return (
    <>
      <ReactLenis root />
      <section className="intro">
        <h1>Intro</h1>
      </section>

      <section className="spotlight">
        <div className="images">
          <AnimatedImage src="/img1.jpg" />
          <AnimatedImage src="/img2.jpg" />
          <AnimatedImage src="/img3.jpg" />
          <AnimatedImage src="/img4.jpg" />
          <AnimatedImage src="/img5.jpg" />
          <AnimatedImage src="/img6.jpg" />
        </div>
      </section>

      <section className="outro">
        <h1>Outro</h1>
      </section>
    </>
  );
}
