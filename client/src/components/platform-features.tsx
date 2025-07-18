import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function PlatformFeatures() {
  const features = [
    {
      feature: "ESG/GHG Assessment",
      description: "AI-powered, standards-aligned, founder-friendly"
    },
    {
      feature: "Auto Reports",
      description: "Generate investor-ready ESG & climate PDFs"
    },
    {
      feature: "Policy Generator",
      description: "Dynamic templates tailored to your gaps"
    },
    {
      feature: "Verified Badge",
      description: "Use on decks, websites, or grant applications"
    },
    {
      feature: "Dashboard",
      description: "Track your ESG + climate metrics in one place"
    },
    {
      feature: "Stakeholder Tools",
      description: "Share results with VCs, accelerators & boards"
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">Platform Features</h2>
          <p className="text-xl text-neutral-600">Everything you need for ESG compliance in one platform</p>
        </div>
        
        <Card className="shadow-lg">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-neutral-50">
                    <TableHead className="font-semibold text-neutral-800">Feature</TableHead>
                    <TableHead className="font-semibold text-neutral-800">Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {features.map((feature, index) => (
                    <TableRow key={index} className="hover:bg-neutral-50">
                      <TableCell className="font-medium">{feature.feature}</TableCell>
                      <TableCell className="text-neutral-600">{feature.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
