export default function WhoItsFor() {
  const personas = [
    {
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      alt: "Diverse startup team collaborating",
      title: "Startups scaling sustainably",
      description: "Growing companies that need credible ESG tracking"
    },
    {
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      alt: "African business professional",
      title: "African & emerging market founders",
      description: "Entrepreneurs building the future in high-growth markets"
    },
    {
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      alt: "Professional investors in meeting",
      title: "VCs, grant funders, and accelerators",
      description: "Investors who need verified sustainability data"
    },
    {
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      alt: "Climate technology innovation",
      title: "Impact ventures",
      description: "Climate, fintech, health, agtech & social impact companies"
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
          {personas.map((persona, index) => (
            <div key={index} className="text-center">
              <img 
                src={persona.image}
                alt={persona.alt}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg" 
              />
              <h3 className="text-lg font-semibold mb-2">{persona.title}</h3>
              <p className="text-neutral-600">{persona.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
