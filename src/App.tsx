import Header from "./components/Header";
import Hero from "./components/Hero";
import {
  About,
  Collections,
  Contact,
  Export,
  FloatingWA,
  Footer,
  Marquee,
  Process,
  Showcase,
  Why,
} from "./components/Sections";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Showcase />
        <About />
        <Why />
        <Export />
        <Process />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}
