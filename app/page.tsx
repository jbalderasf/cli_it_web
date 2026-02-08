import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import Services from "@/components/sections/Services";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <Hero />
      <Services />
    </main>
  );
}
