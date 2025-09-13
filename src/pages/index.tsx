import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ComparisonSection from "@/components/ComparisonSection";
import StepsGuide from "@/components/StepsGuide";
import VideoSection from "@/components/VideoSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section id="hero">
          <HeroSection />
        </section>
        <ComparisonSection />
        <section id="steps">
          <StepsGuide />
        </section>
        <VideoSection />
        <section id="faq">
          <FAQSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <footer className="bg-muted/30 border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 Department of Social Justice & Empowerment. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            SCD-V Division - Direct Beneficiary Transfer Educational Portal
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;