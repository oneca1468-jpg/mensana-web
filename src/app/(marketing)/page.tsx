import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/how-it-works";
import RedLines from "@/components/sections/red-lines";
import ConstructionStatus from "@/components/sections/ConstructionStatus";
import ContactSection from "@/components/sections/ContactSection";
import NewsletterSection from "@/components/sections/NewsletterSection";
import FounderSignature from "@/components/sections/FounderSignature";

export default function Page() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Hero />
      <Problem />
      <HowItWorks />
      <RedLines />
      <ConstructionStatus />
      <ContactSection />
      <NewsletterSection />
      <FounderSignature />
    </div>
  );
}
