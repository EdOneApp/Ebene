import { Hero } from "@/components/home/hero";
import {
  CallToAction,
  Diaspora,
  Figures,
  FlorentSection,
  Lotissements,
  Manifesto,
  Poles,
  Process,
  RealisationsTeaser,
  Renovation,
  ServicesMarquee,
  Statement,
} from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesMarquee />
      <Statement />
      <Poles />
      <Process />
      <Lotissements />
      <Figures />
      <Manifesto />
      <Renovation />
      <Diaspora />
      <FlorentSection />
      <RealisationsTeaser />
      <CallToAction />
    </>
  );
}
