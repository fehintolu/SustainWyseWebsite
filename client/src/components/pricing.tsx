import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Launch",
      price: "$0-$49",
      period: "/month (free)",
      badge: "Beta",
      badgeColor: "bg-secondary/10 text-secondary",
      features: [
        "ESG & GHG Assessment",
        "Light Badge",
        "Basic Dashboard"
      ],
      buttonText: "Start Free",
      buttonStyle: "bg-secondary text-white hover:bg-secondary/90",
      popular: false,
      borderColor: "border-transparent hover:border-secondary"
    },
    {
      name: "Growth",
      price: "$99",
      period: "/month",
      badge: "Most Popular",
      badgeColor: "bg-primary text-white",
      features: [
        "Full Report",
        "Verified Badge",
        "Templates",
        "Advisory Call"
      ],
      buttonText: "Get Started",
      buttonStyle: "bg-primary text-white hover:bg-primary/90",
      popular: true,
      borderColor: "border-primary"
    },
    {
      name: "Scale",
      price: "$299",
      period: "/month",
      badge: null,
      badgeColor: "",
      features: [
        "Stakeholder Dashboard",
        "Multi-user Access",
        "API Integration",
        "Everything in Growth"
      ],
      buttonText: "Contact Sales",
      buttonStyle: "bg-accent text-white hover:bg-accent/90",
      popular: false,
      borderColor: "border-transparent hover:border-accent"
    }
  ];

  const addOns = [
    "Carbon Tracker",
    "Verified Startup Directory",
    "ESG Strategy Workshops"
  ];

  return (
    <section id="pricing" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">Pricing</h2>
          <p className="text-xl text-neutral-600">Choose the plan that fits your stage</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? 'transform scale-105' : ''} border-2 ${plan.borderColor} transition-colors`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className={plan.badgeColor}>{plan.badge}</Badge>
                </div>
              )}
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-neutral-800 mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-primary mb-2">{plan.price}</div>
                  <div className="text-neutral-600">{plan.period}</div>
                  {plan.badge && !plan.popular && (
                    <Badge className={`mt-4 ${plan.badgeColor}`}>{plan.badge}</Badge>
                  )}
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="text-secondary w-5 h-5 mr-3" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button className={`w-full py-3 font-semibold ${plan.buttonStyle}`}>
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-neutral-600 mb-4">Optional add-ons:</p>
          <div className="flex flex-wrap justify-center gap-4">
            {addOns.map((addon, index) => (
              <Badge key={index} variant="secondary" className="bg-white px-4 py-2 text-neutral-700 shadow">
                {addon}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
