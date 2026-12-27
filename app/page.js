import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import WorkSection from "./components/WorkSection";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import FaqSection from "./components/FaqSection";
import BookSection from "./components/BookSection";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <WorkSection />
        <ServicesSection />
        <AboutSection />
        <FaqSection />
        <BookSection />
      </main>
      <SiteFooter />
    </div>
  );
}
