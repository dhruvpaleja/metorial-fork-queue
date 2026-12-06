import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Nav, Marquee, Queue, Method, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Queue />
        <Method />
        <Final />
      </main>
    </>
  );
}
