import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight, Star } from "lucide-react";

const packages = [
  {
    name: "LinkedIn outreach package",
    price: "$799",
    period: "/month",
    description: "LinkedIn outreach package",
    badge: null,
    features: [
      "LinkedIn outreach campaigns",
      "Basic lead generation",
      "Monthly strategy calls",
      "Performance reporting",
      "CRM integration"
    ],
    notIncluded: [
      "AI automation setup",
      "Advanced data enrichment"
    ]
  },
  {
    name: "Email outreach package",
    price: "$999",
    period: "/month",
    description: "Email outreach package",
    badge: "Most Popular",
    features: [
      "Email marketing setup & campaigns",
      "Advanced email marketing automation",
      "Full lead generation & qualification",
      "Prospect listing & data enrichment",
      "Meeting setup & appointment booking",
      "Weekly strategy calls",
      "Advanced analytics & reporting",
      "CRM optimization"
    ],
    notIncluded: []
  },
  {
    name: "Custom package",
    price: "Custom",
    period: "monthly",
    description: "Custom package",
    badge: "Premium",
    features: [
      "Unlimited LinkedIn outreach",
      "Multi-channel campaign management",
      "Advanced AI automation setups",
      "Custom prospect research",
      "Dedicated account manager",
      "Daily performance monitoring",
      "Custom integrations",
      "White-label solutions"
    ],
    notIncluded: []
  }
];

const Packages = () => {
  return (
    <section id="packages" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Choose Your Growth Package
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Scalable solutions designed to match your business needs and growth stage. 
            Each package includes our proven methodologies and dedicated support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`relative card-hover ${
                pkg.badge === "Most Popular" 
                  ? "border-primary shadow-lg card-elegant scale-105" 
                  : "border-border/50"
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className={`${
                    pkg.badge === "Most Popular" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-accent text-accent-foreground"
                  } px-4 py-1`}>
                    {pkg.badge === "Most Popular" && <Star className="w-4 h-4 mr-1" />}
                    {pkg.badge}
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold mb-2">{pkg.name}</CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                  <span className="text-muted-foreground">{pkg.period}</span>
                </div>
                <CardDescription className="text-base">
                  {pkg.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <Check className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {pkg.notIncluded.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-5 h-5 mr-3 flex-shrink-0 flex items-center justify-center">
                        <div className="w-3 h-3 border border-muted-foreground rounded-full"></div>
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 p-8 bg-muted/30 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">Not sure which package is right for you?</h3>
          <p className="text-muted-foreground mb-6">
            Book a free strategy call and we'll help you choose the perfect solution for your business goals.
          </p>
          <Button variant="default" size="lg">
            Schedule Free Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Packages;