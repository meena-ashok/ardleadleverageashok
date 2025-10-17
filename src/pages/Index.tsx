import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import About from "@/components/About";
import LocationsServed from "@/components/LocationsServed";
import FAQ from "@/components/FAQ";
import NewsletterSignup from "@/components/NewsletterSignup";
import Contact from "@/components/Contact";
import { Button } from "@/components/ui/button";
import { Mail, LinkedinIcon, Calendar } from "lucide-react";
import ardLogo from "@/assets/ard-logo.png";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Packages />
      <About />
      <LocationsServed />
      <FAQ />
      <NewsletterSignup />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info with Logo */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img src={ardLogo} alt="ARD Lead Leverage" className="h-10 w-auto" />
                <h3 className="text-xl font-bold">ARD Lead Leverage</h3>
              </div>
              <p className="text-primary-foreground/80 mb-4 max-w-md">
                Transforming businesses through strategic outreach, AI-powered automation, 
                and data-driven lead generation solutions.
              </p>
              <p className="text-sm text-primary-foreground/60">
                © 2025 ARD Lead Leverage. All rights reserved.
              </p>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>LinkedIn Outreach</li>
                <li>Email Marketing</li>
                <li>Lead Generation</li>
                <li>AI Automation</li>
              </ul>
            </div>
            
            {/* Contact Links with Icons */}
            <div>
              <h4 className="font-semibold mb-4">Get in Touch</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a 
                    href="mailto:ashok@ardleadleverage.com" 
                    className="flex items-center space-x-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors group"
                  >
                    <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>Email Us</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.linkedin.com/company/ard-lead-leverage/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center space-x-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors group"
                  >
                    <LinkedinIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
              </ul>
              
              {/* CTA Button */}
              <div className="mt-6">
                <Button variant="outline-white" size="sm" className="w-full" asChild>
                  <a href="https://calendly.com/ashokmeena/15min?month=2025-09" target="_blank" rel="noopener noreferrer">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Meeting
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;
