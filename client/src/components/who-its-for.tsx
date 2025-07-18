import { Rocket, Globe, DollarSign, Sprout } from "lucide-react";

export default function WhoItsFor() {
  const personas = [
    {
      icon: Rocket,
      title: "Startups scaling sustainably",
      description: "Growing companies that need credible ESG tracking",
      bgColor: "bg-primary"
    },
    {
      icon: Globe,
      title: "African & emerging market founders",
      description: "Entrepreneurs building the future in high-growth markets",
      bgColor: "bg-secondary"
    },
    {
      icon: DollarSign,
      title: "VCs, grant funders, and accelerators",
      description: "Investors who need verified sustainability data",
      bgColor: "bg-accent"
    },
    {
      icon: Sprout,
      title: "Impact ventures",
      description: "Climate, fintech, health, agtech & social impact companies",
      bgColor: "bg-primary"
    }
  ];

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">Built for Who?</h2>
          <p className="text-xl text-neutral-600">Resource-conscious teams need clarity, not complexity</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {personas.map((persona, index) => {
            const IconComponent = persona.icon;
            return (
              <div key={index} className="text-center">
                <div className={`w-20 h-20 ${persona.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <IconComponent className="text-white w-10 h-10" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{persona.title}</h3>
                <p className="text-neutral-600">{persona.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
