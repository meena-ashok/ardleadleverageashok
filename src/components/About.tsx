import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Award, 
  Target, 
  TrendingUp, 
  Users,
  ArrowRight,
  Quote
} from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Founder Introduction */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary">Meet Our Founder</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Ashok Meena
              </h2>
              <p className="text-xl text-primary font-semibold mb-4">
                Sales Head & Strategic Growth Expert
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With over 8 years of experience in B2B sales and lead generation, Ashok has helped 
                200+ businesses transform their sales processes and achieve measurable growth. His 
                expertise spans across multiple industries, from tech startups to enterprise solutions.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Ashok's data-driven approach combines traditional sales methodologies with cutting-edge 
                AI automation, delivering results that consistently exceed client expectations.
              </p>
              <Button variant="default" size="lg" asChild>
                <a href="https://www.linkedin.com/in/ashok634/" target="_blank" rel="noopener noreferrer">
                  Connect with Ashok
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </div>

            <div className="relative">
              <Card className="p-8 card-elegant">
                <CardContent className="p-0">
                  <Quote className="w-12 h-12 text-primary mb-6" />
                  <blockquote className="text-lg italic text-foreground mb-4">
                    "Our mission is simple: transform your sales challenges into growth opportunities. 
                    Every campaign we create, every lead we generate, and every strategy we implement 
                    is designed to deliver measurable ROI and sustainable growth."
                  </blockquote>
                  <cite className="text-primary font-semibold">- Ashok Meena, Founder</cite>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Company Mission & Values */}
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why ARD Lead Leverage?
            </h3>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're not just another marketing agency. We're your strategic growth partners, 
              committed to delivering results that matter to your bottom line.
            </p>
          </div>

          {/* Key Differentiators */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6 card-hover">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-2">Proven Results</h4>
                <p className="text-muted-foreground text-sm">
                  Consistent 85%+ response rates across all campaigns
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 card-hover">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-success" />
                </div>
                <h4 className="text-xl font-bold mb-2">Precision Targeting</h4>
                <p className="text-muted-foreground text-sm">
                  Advanced data analysis for perfect prospect matching
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 card-hover">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-accent" />
                </div>
                <h4 className="text-xl font-bold mb-2">Scalable Growth</h4>
                <p className="text-muted-foreground text-sm">
                  Systems that grow with your business needs
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 card-hover">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-2">Dedicated Support</h4>
                <p className="text-muted-foreground text-sm">
                  Personal account management and strategic guidance
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-primary/5 rounded-lg p-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Ready to Transform Your Sales Process?
            </h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join hundreds of businesses that have accelerated their growth with our proven strategies. 
              Book your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="success" size="lg" asChild>
                <a href="https://calendly.com/ashokmeena/15min?month=2025-09" target="_blank" rel="noopener noreferrer">
                  Schedule Free Strategy Call
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;