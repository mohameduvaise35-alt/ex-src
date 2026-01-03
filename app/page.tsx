import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import IntroductionSection from '@/components/sections/introduction';
import ProblemStatementSection from '@/components/sections/problem-statement';
import IncubationProcessSection from '@/components/sections/incubation-process';
import SkillsOutcomesSection from '@/components/sections/skills-outcomes';
import AiIntegrationSection from '@/components/sections/ai-integration';
import ScalabilitySection from '@/components/sections/scalability';
import FutureGoalsSection from '@/components/sections/future-goals';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <IntroductionSection />
        <ProblemStatementSection />
        <IncubationProcessSection />
        <SkillsOutcomesSection />
        <AiIntegrationSection />
        <ScalabilitySection />
        <FutureGoalsSection />
      </main>
      <Footer />
    </div>
  );
}
