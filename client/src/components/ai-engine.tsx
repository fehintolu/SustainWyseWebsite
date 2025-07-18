import { Brain, Globe, MapPin, Plug } from "lucide-react";

export default function AIEngine() {
  const features = [
    {
      icon: Brain,
      title: "Trained on thousands of ESG disclosures",
      description: "Our AI understands startup data and impact models across industries",
      bgColor: "bg-primary"
    },
    {
      icon: Globe,
      title: "Maps to GRI, ISSB, CSRD frameworks",
      description: "Automatically aligned to global standards and reporting requirements",
      bgColor: "bg-secondary"
    },
    {
      icon: MapPin,
      title: "Localized insights for emerging markets",
      description: "Provides relevant guidance for African and Global South startups",
      bgColor: "bg-accent"
    },
    {
      icon: Plug,
      title: "Modular backend",
      description: "Plug into APIs or export PDF reports with enterprise-grade reliability",
      bgColor: "bg-primary"
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-neutral-800 mb-6">Our AI Engine</h2>
            <h3 className="text-2xl font-semibold text-primary mb-6">Smart. Local. Standards-Aligned.</h3>
            
            <div className="space-y-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start">
                    <div className={`w-8 h-8 ${feature.bgColor} rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-4`}>
                      <IconComponent className="text-white w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{feature.title}</h4>
                      <p className="text-neutral-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div>
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Abstract digital technology network visualization representing AI systems" 
              className="rounded-xl shadow-xl w-full h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
