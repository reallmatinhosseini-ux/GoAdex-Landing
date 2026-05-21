import { BackgroundField } from "@/components/BackgroundField";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Manifest } from "@/components/Manifest";
import { HowItWorks } from "@/components/HowItWorks";
import { Marquee } from "@/components/Marquee";
import { Anatomy } from "@/components/Anatomy";
import { Capabilities } from "@/components/Capabilities";
import { Difference } from "@/components/Difference";
import { Waitlist } from "@/components/Waitlist";
import { FAQ } from "@/components/FAQ";
import { Closing } from "@/components/Closing";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <BackgroundField />
      <ScrollProgress />
      <Nav />
      <main className="relative">
        <Hero />
        <Manifest />
        <HowItWorks />
        <Marquee />
        <Anatomy />
        <Capabilities />
        <Difference />
        <Waitlist />
        <FAQ />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
