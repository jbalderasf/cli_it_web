import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import { AISolutions } from "@/components/sections/AISolutions";
import Sponsors from "@/components/sections/Sponsors";
import { Footer } from "@/components/sections/Footer";
import { ServiceDetails } from "@/components/sections/ServiceDetails";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <Hero />
      <Sponsors />
      <Services />
      <AISolutions />
      <ServiceDetails />
      <Footer />
    </main>
  );
}
