import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";
import { InteractiveDemo } from "@/components/landing/InteractiveDemo";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { AICapabilities } from "@/components/landing/AICapabilities";
import { UseCases } from "@/components/landing/UseCases";
import { ExampleVideos } from "@/components/landing/ExampleVideos";
import { WhyThisProduct } from "@/components/landing/WhyThisProduct";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <InteractiveDemo />
      <HowItWorks />
      <AICapabilities />
      <UseCases />
      <ExampleVideos />
      <WhyThisProduct />
      <FinalCTA />
      <Footer />
    </div>
  );
}
