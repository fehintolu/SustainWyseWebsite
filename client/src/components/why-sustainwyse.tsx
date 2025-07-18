import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function WhySustainWyse() {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">Why SustainWyse?</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Investors. Customers. Regulators. They're all asking the same thing:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Card className="bg-red-50 border-l-4 border-red-400">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-red-800 mb-2">The Challenge</h3>
                <ul className="space-y-2 text-red-700">
                  <li>• How are you tracking your emissions?</li>
                  <li>• Are your governance practices transparent?</li>
                  <li>• Are you building responsibly and can you prove it?</li>
                </ul>
                <p className="mt-4 text-red-600 font-medium">Most ESG tools are built for global corporations, not growing startups.</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-8">
            <Card className="bg-green-50 border-l-4 border-secondary">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-green-800 mb-2">SustainWyse Changes That</h3>
                <p className="text-green-700 mb-4">
                  We're building the AI infrastructure for sustainability compliance tailored to startups, optimized for scale, and localized for emerging markets.
                </p>
                <div className="flex items-center text-green-600">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="font-medium">Built for startups, by startup experts</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
