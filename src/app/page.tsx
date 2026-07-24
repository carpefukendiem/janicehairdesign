import { About } from "@/components/About";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { Lookbook } from "@/components/Lookbook";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Lookbook />
      <Testimonials />
      <CTA />
    </main>
  );
}
