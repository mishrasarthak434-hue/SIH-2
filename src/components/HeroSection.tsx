import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-banking.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Scholarship Success Made Simple
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Understand the difference between Aadhaar linked and DBT enabled bank accounts to receive your Pre-Matric and Post-Matric scholarships without delays.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="hero" 
                size="lg"
                className="text-lg px-8 py-4"
                onClick={() => document.getElementById('comparison')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn the Difference
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-4 bg-white/10 border-white/30 text-white hover:bg-white/20"
                onClick={() => document.getElementById('video')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Watch Video Guide
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Banking and scholarship illustration"
              className="w-full h-auto rounded-lg shadow-strong"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;