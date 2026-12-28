import { Hero } from "@/components/home/hero";
import {
  CallToAction,
  Diaspora,
  Figures,
  FlorentTeaser,
  ModelesTeaser,
  Process,
  RealisationsTeaser,
  ServicesMarquee,
  Statement,
} from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesMarquee />
      <Statement />
      <Process />
      <ModelesTeaser />
      <Figures />
      <FlorentTeaser />
      <RealisationsTeaser />
      <Diaspora />
      <CallToAction />
    </>
  );
}
