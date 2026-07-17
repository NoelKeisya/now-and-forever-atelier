import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Showreel from "@/components/sections/Showreel";
import Packages from "@/components/sections/Packages";
import BookingSection from "@/components/sections/BookingSection";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Portfolio />
      <Showreel />
      <Packages />
      <BookingSection />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
