import SiteHeader from "@/components/site-header";
import Hero from "@/components/hero";
import Process from "@/components/process";
import Services from "@/components/services";
import Contact from "@/components/contact";
import SiteFooter from "@/components/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Process />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}