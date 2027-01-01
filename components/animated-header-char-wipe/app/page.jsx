import AnimatedHeader from "../components/AnimatedHeader";

export default function Home() {
  return (
    <main>
      <section className="one">
        <AnimatedHeader>
          <h1>lorem ipsum dolor sit</h1>
        </AnimatedHeader>
      </section>

      <section className="two">
        <AnimatedHeader animateOnScroll>
          <h1>lorem ipsum dolor sit, amet consectetur adipisicing</h1>
        </AnimatedHeader>
      </section>

      <section className="three">
        <AnimatedHeader scrub>
          <h1>lorem ipsum dolor sit amet</h1>
        </AnimatedHeader>
      </section>
    </main>
  );
}
