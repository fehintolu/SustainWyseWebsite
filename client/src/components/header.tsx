import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Leaf } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                <Leaf className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-primary">SustainWyse</span>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection("product")}
              className="text-neutral-500 hover:text-primary transition-colors"
            >
              Product
            </button>
            <button 
              onClick={() => scrollToSection("pricing")}
              className="text-neutral-500 hover:text-primary transition-colors"
            >
              Pricing
            </button>
            <button 
              onClick={() => scrollToSection("verified")}
              className="text-neutral-500 hover:text-primary transition-colors"
            >
              Verified Badge
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="text-neutral-500 hover:text-primary transition-colors"
            >
              About
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="hidden md:block text-primary hover:text-primary/80">
              Login
            </Button>
            <Button 
              onClick={() => scrollToSection("demo")}
              className="bg-primary text-white hover:bg-primary/90"
            >
              Book Demo
            </Button>
            
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  <button 
                    onClick={() => scrollToSection("product")}
                    className="text-left py-2 text-neutral-600 hover:text-primary"
                  >
                    Product
                  </button>
                  <button 
                    onClick={() => scrollToSection("pricing")}
                    className="text-left py-2 text-neutral-600 hover:text-primary"
                  >
                    Pricing
                  </button>
                  <button 
                    onClick={() => scrollToSection("verified")}
                    className="text-left py-2 text-neutral-600 hover:text-primary"
                  >
                    Verified Badge
                  </button>
                  <button 
                    onClick={() => scrollToSection("about")}
                    className="text-left py-2 text-neutral-600 hover:text-primary"
                  >
                    About
                  </button>
                  <button 
                    onClick={() => scrollToSection("demo")}
                    className="text-left py-2 text-neutral-600 hover:text-primary"
                  >
                    Book Demo
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
