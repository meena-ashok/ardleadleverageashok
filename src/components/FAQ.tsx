import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is lead generation and how does it work?",
      answer: "Lead generation is the process of identifying and attracting potential customers (leads) for your business. At ARD Lead Leverage, we use AI-powered tools and proven strategies to find your ideal prospects, engage them through personalized outreach campaigns on LinkedIn and email, and nurture them until they're ready to book a meeting with you."
    },
    {
      question: "Do you serve businesses in the USA and Europe?",
      answer: "Yes, ARD Lead Leverage serves businesses across the United States and Europe, including the UK, Germany, France, Italy, Spain, Netherlands, Sweden, Norway, and Denmark. Our strategies are tailored to comply with local regulations like GDPR in Europe and CAN-SPAM in the USA."
    },
    {
      question: "What makes your LinkedIn outreach different?",
      answer: "Our LinkedIn outreach campaigns achieve 85%+ response rates through personalized messaging, strategic connection timing, and relationship-focused approaches. We optimize profiles, craft custom messaging frameworks, and use advanced targeting to reach decision-makers in your ideal customer profile."
    },
    {
      question: "How quickly can I see results from your lead generation services?",
      answer: "Most clients see initial results within 2-4 weeks of campaign launch. However, optimal results typically develop over 6-12 weeks as we refine targeting, messaging, and processes based on performance data. We provide weekly performance reports to track progress."
    },
    {
      question: "What industries do you work with?",
      answer: "We work with B2B companies across various industries including SaaS, technology, professional services, manufacturing, healthcare, finance, and consulting. Our proven methodologies adapt to different industries while maintaining compliance with regional regulations in the USA and Europe."
    },
    {
      question: "How do you ensure GDPR compliance for European clients?",
      answer: "All our European campaigns are fully GDPR compliant. We implement proper consent mechanisms, provide clear opt-out options, maintain detailed records of data processing, and ensure all prospect data is handled according to EU data protection regulations."
    },
    {
      question: "What's included in your AI automation setups?",
      answer: "Our AI automation includes intelligent prospect scoring, personalized message generation, optimal send timing, automated follow-up sequences, response categorization, and performance optimization. We integrate with popular CRM systems and provide comprehensive training on all tools."
    },
    {
      question: "Do you provide training and ongoing support?",
      answer: "Yes, every package includes comprehensive training, regular strategy calls, and ongoing support. Our team provides guidance on best practices, campaign optimization, and helps your internal team understand and leverage all implemented systems."
    },
    {
      question: "What's your pricing model and how does billing work?",
      answer: "We offer transparent monthly pricing starting at $799 for LinkedIn outreach, $999 for comprehensive email marketing, and custom pricing for enterprise solutions. All packages include setup, campaign management, reporting, and support with no hidden fees."
    },
    {
      question: "How do you measure and report campaign success?",
      answer: "We track key metrics including response rates, meeting bookings, qualified leads generated, pipeline value, and ROI. You receive weekly performance reports with detailed analytics, insights, and recommendations for optimization. All data is accessible through your dedicated dashboard."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get answers to common questions about our lead generation and sales growth services 
              for businesses in the USA and Europe.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border/50 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <h3 className="text-lg font-semibold text-foreground">
                    {faq.question}
                  </h3>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12 p-8 bg-muted/30 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-muted-foreground mb-6">
              Schedule a free strategy call to discuss your specific needs and get personalized answers.
            </p>
            <a 
              href="https://calendly.com/ashokmeena/15min?month=2025-09" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-success text-success-foreground hover:bg-success-hover h-11 rounded-md px-8 font-semibold"
            >
              Schedule Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;