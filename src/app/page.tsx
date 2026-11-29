import { Metadata } from "next";
import Aboutus from "./components/home/about-us";
import Contact from "./components/home/contact";
import Faq from "./components/home/faq";
import HeroSection from "./components/home/hero";
import Portfolio from "./components/home/portfolio";
import Pricing from "./components/home/pricing";
import Resources from "./components/home/resources";
import Services from "./components/home/services";
import StatsFacts from "./components/home/stats-facts";
import Team from "./components/home/team";
import Testimonial from "./components/home/testimonial";
import { getAllProjects } from "@/lib/markdown";
import { getAllBlogs } from "@/lib/blogmarkdown";

export const metadata: Metadata = {
  title: {
    absolute: "Creative Hola | Agencia de Diseño Web y SEO en Palma de Mallorca",
  },
  alternates: { canonical: "/" },
};

export default function Home() {
  const projects = getAllProjects(["title", "slug", "ScopeOfWork", "industry", "coverImage"]);
  const blogs = getAllBlogs(["title", "slug", "date", "coverImage"])
    .sort((a: any, b: any) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 3);

  return (
    <>
      <HeroSection />
      <StatsFacts />
      <Portfolio projects={projects} />
      <Services />
      <Aboutus />
      <Testimonial />
      <Team teamdataNumber='06' />
      <Pricing />
      <Faq />
      <Resources blogs={blogs} />
      <Contact contactdataNumber='10' />
    </>
  );
}
