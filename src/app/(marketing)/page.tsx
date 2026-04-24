import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/how-it-works";
import RedLines from "@/components/sections/red-lines";
import CurrentState from "@/components/sections/current-state";
import FoundationStrip from "@/components/sections/foundation-strip";
import ContactSection from "@/components/sections/ContactSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function Page() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Hero />
      <CurrentState />
      <FoundationStrip />
      <Problem />
      <HowItWorks />
      <RedLines />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}
