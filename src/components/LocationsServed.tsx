import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, MapPin, Users, TrendingUp } from "lucide-react";

const LocationsServed = () => {
  const regions = [
    {
      region: "United States",
      countries: ["USA"],
      icon: "🇺🇸",
      description: "Comprehensive lead generation and sales automation services across all US states, compliant with CAN-SPAM regulations.",
      specialties: ["B2B SaaS companies", "Technology startups", "Professional services", "Manufacturing"]
    },
    {
      region: "United Kingdom", 
      countries: ["UK"],
      icon: "🇬🇧",
      description: "Expert LinkedIn outreach and email marketing services for British businesses, fully GDPR compliant.",
      specialties: ["FinTech companies", "Healthcare services", "E-commerce", "Consulting firms"]
    },
    {
      region: "European Union",
      countries: ["Germany", "France", "Italy", "Spain", "Netherlands", "Sweden"],
      icon: "🇪🇺", 
      description: "Multi-language lead generation campaigns across major EU markets with full GDPR compliance.",
      specialties: ["Industrial companies", "Automotive", "Green technology", "Digital agencies"]
    }
  ];

  const stats = [
    {
      icon: Globe,
      value: "12+",
      label: "Countries Served",
      description: "Active campaigns across USA and Europe"
    },
    {
      icon: Users,
      value: "200+",
      label: "International Clients",
      description: "Businesses successfully scaled globally"
    },
    {
      icon: TrendingUp,
      value: "85%+",
      label: "Average Response Rate",
      description: "Consistent results across all regions"
    },
    {
      icon: MapPin,
      value: "24/7",
      label: "Global Support",
      description: "Round-the-clock campaign monitoring"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary">Global Reach</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Serving Businesses Across USA & Europe
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our proven lead generation strategies are tailored for each market, ensuring compliance 
            with local regulations while delivering exceptional results across different cultures and business environments.
          </p>
        </div>

        {/* Regional Coverage */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {regions.map((region, index) => (
            <Card key={index} className="card-hover p-6">
              <CardContent className="p-0">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">{region.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{region.region}</h3>
                  <p className="text-muted-foreground mb-4">{region.description}</p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                    Key Industries
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {region.specialties.map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Global Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 card-hover">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Compliance Section */}
        <div className="mt-16 p-8 bg-background rounded-lg border border-border/50">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Compliance & Data Protection</h3>
            <p className="text-muted-foreground mb-6 max-w-3xl mx-auto">
              All our campaigns are fully compliant with regional regulations including GDPR (Europe), 
              CAN-SPAM Act (USA), CASL (Canada), and other local data protection laws. Your prospects' 
              data is always handled with the highest security standards.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-success/10 text-success border-success/20">GDPR Compliant</Badge>
              <Badge className="bg-success/10 text-success border-success/20">CAN-SPAM Compliant</Badge>
              <Badge className="bg-success/10 text-success border-success/20">ISO 27001 Standards</Badge>
              <Badge className="bg-success/10 text-success border-success/20">SOC 2 Type II</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationsServed;