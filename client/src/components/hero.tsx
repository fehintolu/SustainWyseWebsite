import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="gradient-bg text-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              The AI Platform for ESG, Carbon & Compliance
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-white/90">
              SustainWyse helps startups and SMEs in emerging markets measure, report, and improve their sustainability performance powered by AI and local intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-white text-primary hover:bg-neutral-50 font-semibold hover-scale"
                onClick={() => scrollToSection("product")}
              >
                Try the Platform
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold"
                onClick={() => scrollToSection("verified")}
              >
                Get Verified
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold"
                onClick={() => scrollToSection("demo")}
              >
                Book a Demo
              </Button>
            </div>
          </div>
          <div className="lg:block">
            <img 
              src="https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Wind turbines and solar panels representing renewable energy and climate sustainability" 
              className="rounded-xl shadow-2xl w-full h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
