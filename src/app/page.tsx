import { Navigation } from "@/components/arya/Navigation";
import { ScrollProgress } from "@/components/arya/ScrollProgress";
import { KeyboardShortcuts } from "@/components/arya/KeyboardShortcuts";
import { Hero } from "@/components/arya/Hero";
import { TrustStrip } from "@/components/arya/TrustStrip";
import { Services } from "@/components/arya/Services";
import { TechStack } from "@/components/arya/TechStack";
import { BuildIndex } from "@/components/arya/BuildIndex";
import { SelectedWork } from "@/components/arya/SelectedWork";
import { Testimonials } from "@/components/arya/Testimonials";
import { WhyArya } from "@/components/arya/WhyArya";
import { ClientDeliverables } from "@/components/arya/ClientDeliverables";
import { WhatIHandle } from "@/components/arya/WhatIHandle";
import { ProjectCategories } from "@/components/arya/ProjectCategories";
import { Packages } from "@/components/arya/Packages";
import { ResponsibilityMatrix } from "@/components/arya/ResponsibilityMatrix";
import { BudgetEstimator } from "@/components/arya/BudgetEstimator";
import { ProjectFitQuiz } from "@/components/arya/ProjectFitQuiz";
import { Process } from "@/components/arya/Process";
import { ExistingProjectReview } from "@/components/arya/ExistingProjectReview";
import { TransparencySection } from "@/components/arya/TransparencySection";
import { PostLaunchSupport } from "@/components/arya/PostLaunchSupport";
import { ProjectFit } from "@/components/arya/ProjectFit";
import { About } from "@/components/arya/About";
import { FAQ } from "@/components/arya/FAQ";
import { FinalCTA } from "@/components/arya/FinalCTA";
import { ProjectForm } from "@/components/arya/ProjectForm";
import { Footer } from "@/components/arya/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ScrollProgress />
      <Navigation />
      <KeyboardShortcuts />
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
        <FAQ />
        <FinalCTA />
        <ProjectForm />
      </main>
      <Footer />
    </div>
  );
}
