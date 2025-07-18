import { Leaf } from "lucide-react";
import { FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const productLinks = [
    "ESG + GHG Assessment",
    "Report Generator", 
    "Verified Badge",
    "Policy Templates",
    "Compliance Dashboard",
    "Carbon Tracker (Beta)"
  ];

  const companyLinks = [
    "About Us",
    "Contact",
    "Mission"
  ];

  const resourceLinks = [
    "Blog (Coming Soon)",
    "ESG Playbooks",
    "Verified Directory",
    "FAQ"
  ];

  const supportLinks = [
    "Book a Demo",
    "Talk to Our Team",
    "Join the Beta"
  ];

  const legalLinks = [
    "Privacy Policy",
    "Terms of Service"
  ];

  return (
    <footer id="demo" className="bg-neutral-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                <Leaf className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold">SustainWyse</span>
            </div>
            <p className="text-neutral-300 mb-6">
              The AI platform for ESG, carbon & compliance. Built for emerging markets, powered by AI.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <FaLinkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <FaTwitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <FaYoutube className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Products</h3>
            <ul className="space-y-3 text-neutral-300">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3 text-neutral-300">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
            
            <h3 className="font-semibold text-lg mb-4 mt-8">Resources</h3>
            <ul className="space-y-3 text-neutral-300">
              {resourceLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-3 text-neutral-300">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
            
            <h3 className="font-semibold text-lg mb-4 mt-8">Legal</h3>
            <ul className="space-y-3 text-neutral-300">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-700 mt-12 pt-8 text-center">
          <p className="text-neutral-300">
            © SustainWyse™ 2025. All rights reserved. Built for Emerging Markets. Powered by AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
