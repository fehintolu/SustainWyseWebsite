export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Smart Assessment",
      description: "Our form dynamically adapts to your sector, stage, and market.",
      bgColor: "bg-primary"
    },
    {
      number: "2",
      title: "Instant Reports",
      description: "Receive AI-generated ESG and carbon impact reports aligned to global standards.",
      bgColor: "bg-secondary"
    },
    {
      number: "3",
      title: "Action Toolkit",
      description: "Download policy templates, benchmark scores, and investor packs.",
      bgColor: "bg-accent"
    },
    {
      number: "4",
      title: "Live Dashboard",
      description: "Monitor emissions, governance readiness, and risk in real-time.",
      bgColor: "bg-primary"
    },
    {
      number: "5",
      title: "Get Verified",
      description: "Showcase credibility with the \"SustainWyse Verified\" badge.",
      bgColor: "bg-secondary"
    }
  ];

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">How It Works</h2>
          <p className="text-xl text-neutral-600">Simple, smart, and standards-aligned</p>
        </div>
        
        <div className="grid md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className={`w-16 h-16 ${step.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className="text-white font-bold text-xl">{step.number}</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-neutral-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
