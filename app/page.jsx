import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import DotNav from "@/components/DotNav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Sectors from "@/components/Sectors";
import Process from "@/components/Process";
import Sustainability from "@/components/Sustainability";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <DotNav />
      <main>
        <Hero />
        <About />
        <Services />
        <Sectors />
        <Process />
        <Sustainability />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
