import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem1";
import Features from "./components/Features";
import Vision from "./components/Vision";
import Founder from "./components/Founder";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <Vision />
      <Founder />
      <Footer />
    </>
  );
}