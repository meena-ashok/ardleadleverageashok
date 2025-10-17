import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  Clock,
  ArrowRight,
  Calendar
} from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Let's Start Your Growth Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to scale your business with proven outreach strategies? Book your free consultation 
              or get in touch to discuss your specific needs.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Other Ways to Connect
                </h3>
                <div className="space-y-6">
                  <Card className="p-6 card-hover">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">
                          Schedule Direct Booking
                        </h4>
                        <p className="text-muted-foreground mb-4">
                          Book a time that works for you using our calendar system.
                        </p>
                        <Button variant="outline" size="sm" asChild>
                          <a href="https://calendly.com/ashokmeena/15min?month=2025-09" target="_blank" rel="noopener noreferrer">
                            View Available Times
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 card-hover">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-success" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">
                          Email Us Directly
                        </h4>
                        <p className="text-muted-foreground mb-2">
                          ashok@ardleadleverage.com
                        </p>
                        <p className="text-sm text-muted-foreground">
                          We typically respond within 2-4 hours
                        </p>
                      </div>
                    </div>
                  </Card>

                </div>
              </div>

              {/* Response Times */}
              <Card className="p-6 bg-muted/30">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-foreground">Our Response Promise</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Strategy calls scheduled within 24 hours</li>
                  <li>• Email responses within 2-4 hours (business days)</li>
                  <li>• Custom proposals delivered within 48 hours</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;