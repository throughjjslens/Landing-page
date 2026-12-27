import { getStats } from "../lib/instagram";
import ScrollMotion from "./components/ScrollMotion";
import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import WorkSection from "./components/WorkSection";
import ServicesSection from "./components/ServicesSection";
import DeliverySection from "./components/DeliverySection";
import PackagesSection from "./components/PackagesSection";
import HowSection from "./components/HowSection";
import MeetSection from "./components/MeetSection";
import FaqSection from "./components/FaqSection";
import BookSection from "./components/BookSection";
import SiteFooter from "./components/SiteFooter";

// Rebuild the page every 6 hours so the Instagram numbers stay current.
export const revalidate = 21600;
export const maxDuration = 60;

export default async function Home() {
  const stats = await getStats();

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <WorkSection stats={stats} />
        <ServicesSection />
        <DeliverySection />
        <PackagesSection />
        <HowSection />
        <MeetSection />
        <FaqSection />
        <BookSection />
      </main>
      <SiteFooter />
      <ScrollMotion />
    </div>
  );
}
