import { Button } from "@/components/ui/button";

export default function FinalCTA() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 gradient-bg text-white">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Lead with Trust?</h2>
        <p className="text-xl lg:text-2xl mb-8 text-white/90">
          Let AI power your ESG journey. SustainWyse helps you go from "we're working on it" to "we've got it covered" instantly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            className="bg-white text-primary hover:bg-neutral-50 font-semibold hover-scale"
            onClick={() => scrollToSection("product")}
          >
            Start My Assessment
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
    </section>
  );
}
