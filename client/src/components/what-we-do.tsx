import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, FileText, Lightbulb, Award, Gauge, Rocket } from "lucide-react";

export default function WhatWeDo() {
  const features = [
    {
      icon: TrendingUp,
      title: "Complete AI-guided ESG & GHG assessments",
      description: "Smart forms that adapt to your sector, stage, and market for accurate compliance measurement.",
      bgColor: "bg-primary"
    },
    {
      icon: FileText,
      title: "Generate audit-ready reports in minutes",
      description: "AI-powered reports aligned to global standards like ISSB, CSRD, and GRI.",
      bgColor: "bg-secondary"
    },
    {
      icon: Lightbulb,
      title: "Access personalized policy recommendations",
      description: "Dynamic templates and actionable insights tailored to your specific gaps.",
      bgColor: "bg-accent"
    },
    {
      icon: Award,
      title: "Earn credibility with our Verified Badge",
      description: "Showcase your commitment with a trusted verification badge for websites and presentations.",
      bgColor: "bg-primary"
    },
    {
      icon: Gauge,
      title: "Track performance via compliance dashboards",
      description: "Monitor emissions, governance readiness, and risk in real-time.",
      bgColor: "bg-secondary"
    },
    {
      icon: Rocket,
      title: "Get investor-ready fast",
      description: "Access investor packs, benchmark scores, and compliance documentation.",
      bgColor: "bg-accent"
    }
  ];

  return (
    <section id="product" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">What We Do</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            SustainWyse is your automated ESG & climate compliance layer.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                    <IconComponent className="text-white w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-neutral-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
