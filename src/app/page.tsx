import dynamic from "next/dynamic";
import { Navigation } from "@/components/arya/Navigation";
import { ScrollProgress } from "@/components/arya/ScrollProgress";
import { KeyboardShortcuts } from "@/components/arya/KeyboardShortcuts";
import { CommandPalette } from "@/components/arya/CommandPalette";
import { Hero } from "@/components/arya/Hero";
import { TrustStrip } from "@/components/arya/TrustStrip";
import { Services } from "@/components/arya/Services";
import { TechStack } from "@/components/arya/TechStack";
import { Testimonials } from "@/components/arya/Testimonials";
import { WhyArya } from "@/components/arya/WhyArya";
import { ClientDeliverables } from "@/components/arya/ClientDeliverables";
import { WhatIHandle } from "@/components/arya/WhatIHandle";
import { ProjectCategories } from "@/components/arya/ProjectCategories";
import { ProjectTypeComparison } from "@/components/arya/ProjectTypeComparison";
import { Packages } from "@/components/arya/Packages";
import { ResponsibilityMatrix } from "@/components/arya/ResponsibilityMatrix";
import { Process } from "@/components/arya/Process";
import { TransparencySection } from "@/components/arya/TransparencySection";
import { PostLaunchSupport } from "@/components/arya/PostLaunchSupport";
import { ProjectFit } from "@/components/arya/ProjectFit";
import { About } from "@/components/arya/About";
import { ServiceAreaMap } from "@/components/arya/ServiceAreaMap";
import { FinalCTA } from "@/components/arya/FinalCTA";
import { ChangelogStrip } from "@/components/arya/ChangelogStrip";
import { CookieConsent } from "@/components/arya/CookieConsent";
import { Footer } from "@/components/arya/Footer";

// Lazy-load below-the-fold interactive client components to reduce initial JS bundle.
// All use ssr: true (ssr: false is not allowed in Server Components); the client
// components still hydrate client-side while their JS is code-split into separate chunks.
const BuildIndex = dynamic(() => import("@/components/arya/BuildIndex").then((m) => m.BuildIndex), {
  ssr: true,
  loading: () => <SectionSkeleton />,
});
const SelectedWork = dynamic(() => import("@/components/arya/SelectedWork").then((m) => m.SelectedWork), {
  ssr: true,
  loading: () => <SectionSkeleton />,
});
const BudgetEstimator = dynamic(() => import("@/components/arya/BudgetEstimator").then((m) => m.BudgetEstimator), {
  ssr: true,
  loading: () => <SectionSkeleton />,
});
const ProjectFitQuiz = dynamic(() => import("@/components/arya/ProjectFitQuiz").then((m) => m.ProjectFitQuiz), {
  ssr: true,
  loading: () => <SectionSkeleton />,
});
const ExistingProjectReview = dynamic(() => import("@/components/arya/ExistingProjectReview").then((m) => m.ExistingProjectReview), {
  ssr: true,
  loading: () => <SectionSkeleton />,
});
const FAQ = dynamic(() => import("@/components/arya/FAQ").then((m) => m.FAQ), {
  ssr: true,
  loading: () => <SectionSkeleton />,
});
const ProjectForm = dynamic(() => import("@/components/arya/ProjectForm").then((m) => m.ProjectForm), {
  ssr: true,
  loading: () => <SectionSkeleton />,
});

function SectionSkeleton() {
  return (
    <div className="py-16 sm:py-24" aria-hidden>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-48 bg-ink/10 nb-border-2" />
        <div className="mt-6 h-32 w-full bg-ink/5 nb-border-2" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ScrollProgress />
      <Navigation />
      <KeyboardShortcuts />
      <CommandPalette />
      <CookieConsent />
      <main id="main-content" className="flex-1">
        <Hero />
        <TrustStrip />
        <Services />
        <TechStack />
        <BuildIndex />
        <SelectedWork />
        <Testimonials />
        <WhyArya />
        <ClientDeliverables />
        <WhatIHandle />
        <ProjectCategories />
        <ProjectTypeComparison />
        <Packages />
        <ResponsibilityMatrix />
        <BudgetEstimator />
        <ProjectFitQuiz />
        <Process />
        <ExistingProjectReview />
        <TransparencySection />
        <PostLaunchSupport />
        <ProjectFit />
        <About />
        <ServiceAreaMap />
        <FAQ />
        <FinalCTA />
        <ProjectForm />
        <ChangelogStrip />
      </main>
      <Footer />
    </div>
  );
}
