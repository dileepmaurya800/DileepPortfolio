import Background from "../components/Background";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Background />
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
