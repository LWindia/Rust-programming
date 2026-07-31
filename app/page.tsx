import { ScrollProgress, CursorGlow } from '@/components/scroll-effects';
import { PremiumBackground } from '@/components/premium-background';
import { Navigation } from '@/components/navigation';
import { SectionDivider, SectionDividerDiamond, SectionBlend, SectionWave } from '@/components/section-divider';
import { Hero } from '@/components/sections/hero';
import { Mentor } from '@/components/sections/mentor';
import { WhyRust } from '@/components/sections/why-rust';
import { Companies } from '@/components/sections/companies';
import { Curriculum } from '@/components/sections/curriculum';
import { Skills, Outcomes, Audience, Features } from '@/components/sections/skills-outcomes';
import { Comparison } from '@/components/sections/comparison';
import { FAQ } from '@/components/sections/faq';
import { CTA } from '@/components/sections/cta';
import { Footer } from '@/components/sections/footer';
import { EnquiryForm } from '@/components/sections/enquiry-form';
import { PopupForm } from '@/components/popup-form';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#F9F5F1] text-[#1E2650]">
      <PremiumBackground />
      <ScrollProgress />
      <CursorGlow />
      <Navigation />
      <PopupForm />

      <Hero />

      <SectionBlend variant="both" />
      <Companies />

      <SectionDivider />
      <WhyRust />

      <SectionWave />
      <Mentor />

      <SectionDividerDiamond />
      <Curriculum />

      <SectionDivider />
      <Skills />

      <SectionBlend variant="both" />
      <Outcomes />

      <SectionWave flip />
      <Audience />

      <SectionDividerDiamond />
      <Comparison />

      <SectionBlend variant="down" />
      <Features />

      <SectionDivider />
      <EnquiryForm />

      <SectionWave />
      <CTA />

      <SectionDividerDiamond />
      <FAQ />

      <Footer />
    </main>
  );
}
