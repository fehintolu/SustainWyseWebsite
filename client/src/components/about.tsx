import { MapPin, Globe, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-neutral-800 mb-6">About SustainWyse</h2>
            <p className="text-xl text-neutral-600 mb-6">
              SustainWyse is an AI-first climate and ESG platform helping emerging market startups track, report, and share their sustainability performance.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <MapPin className="text-primary w-5 h-5 mr-3" />
                <span className="text-neutral-700">Built in the UK. Rooted in Africa. Scaling globally.</span>
              </div>
              <div className="flex items-center">
                <Globe className="text-primary w-5 h-5 mr-3" />
                <span className="text-neutral-700">UK-based | Africa-first</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-primary w-5 h-5 mr-3" />
                <span className="text-neutral-700">hello@sustainwyse.com</span>
              </div>
              <div className="flex items-center">
                <FaLinkedin className="text-primary w-5 h-5 mr-3" />
                <span className="text-neutral-700">@SustainWyse</span>
              </div>
            </div>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1569748130764-3fed0c102c59?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Global sustainability and technology concept" 
              className="rounded-xl shadow-xl w-full h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
