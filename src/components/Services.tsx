import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  LinkedinIcon, 
  Mail, 
  Target, 
  Users, 
  Calendar,
  Bot,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: LinkedinIcon,
    title: "LinkedIn Outreach Campaigns",
    description: "Personalized LinkedIn campaigns that build relationships and generate quality leads with proven messaging frameworks.",
    features: ["Personalized connection requests", "Follow-up sequences", "Profile optimization", "Campaign analytics"]
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "High-converting email campaigns that nurture prospects and drive conversions with advanced automation.",
    features: ["Custom email sequences", "A/B testing", "Deliverability optimization", "Performance tracking"]
  },
  {
    icon: Target,
    title: "Lead Generation",
    description: "Targeted lead generation strategies that identify and attract your ideal customers at scale.",
    features: ["Ideal customer profiling", "Multi-channel approach", "Lead scoring", "Quality assurance"]
  },
  {
    icon: Users,
    title: "Prospect Listing & Data Enrichment",
    description: "Comprehensive prospect research and data enrichment to fuel your sales pipeline with quality contacts.",
    features: ["Contact verification", "Company insights", "Decision maker identification", "CRM integration"]
  },
  {
    icon: Calendar,
    title: "Meeting Setup & Appointment Booking",
    description: "Seamless appointment booking and meeting coordination that converts prospects into scheduled calls.",
    features: ["Calendar integration", "Automated scheduling", "Reminder sequences", "No-show reduction"]
  },
  {
    icon: Bot,
    title: "AI Tool Setups for Outreach Automation",
    description: "Custom AI-powered automation setups that scale your outreach while maintaining personal touch.",
    features: ["AI workflow design", "Tool integration", "Performance optimization", "Training & support"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Complete Sales Growth Solutions for USA & Europe
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From initial outreach to closed deals, we provide end-to-end B2B lead generation solutions 
            that transform your sales process and drive measurable results across American and European markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="card-hover border-border/50 bg-card">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <ArrowRight className="w-4 h-4 text-success mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
        </div>
      </div>
    </section>
  );
};

export default Services;