import { Navigation } from "@/components/arya/Navigation";
import { Hero } from "@/components/arya/Hero";
import { TrustStrip } from "@/components/arya/TrustStrip";
import { Services } from "@/components/arya/Services";
import { BuildIndex } from "@/components/arya/BuildIndex";
import { SelectedWork } from "@/components/arya/SelectedWork";
import { Testimonials } from "@/components/arya/Testimonials";
import { WhyArya } from "@/components/arya/WhyArya";
import { ClientDeliverables } from "@/components/arya/ClientDeliverables";
import { WhatIHandle } from "@/components/arya/WhatIHandle";
import { ProjectCategories } from "@/components/arya/ProjectCategories";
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
      <Navigation />
      <main id="main-content" className="flex-1">
        <Hero />
        <TrustStrip />
        <Services />
        <BuildIndex />
        <SelectedWork />
        <Testimonials />
        <WhyArya />
        <ClientDeliverables />
        <WhatIHandle />
        <ProjectCategories />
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
