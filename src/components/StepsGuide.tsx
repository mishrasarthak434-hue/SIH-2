import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  CreditCard, 
  FileText, 
  CheckCircle, 
  Download,
  ArrowRight 
} from "lucide-react";
import conversionSteps from "@/assets/conversion-steps.jpg";

const StepsGuide = () => {
  const steps = [
    {
      number: 1,
      title: "Visit Your Bank Branch",
      description: "Go to the bank where you have your existing Aadhaar linked account",
      icon: Building2,
      details: [
        "Carry your original Aadhaar card",
        "Bring your bank passbook or debit card",
        "Visit during banking hours"
      ]
    },
    {
      number: 2,
      title: "Request DBT Enablement",
      description: "Ask the bank officer to enable DBT (Direct Beneficiary Transfer) on your account",
      icon: CreditCard,
      details: [
        "Specifically mention 'DBT enablement'",
        "Inform them it's for scholarship receipt",
        "Ensure they understand it's different from basic Aadhaar linking"
      ]
    },
    {
      number: 3,
      title: "Complete the Form",
      description: "Fill out the DBT enablement form provided by the bank",
      icon: FileText,
      details: [
        "Provide accurate Aadhaar details",
        "Double-check all information",
        "Sign where required"
      ]
    },
    {
      number: 4,
      title: "Verification & Confirmation",
      description: "Bank will verify your details and enable DBT on your account",
      icon: CheckCircle,
      details: [
        "Bank will verify Aadhaar with account details",
        "You'll receive confirmation SMS/email",
        "Process usually takes 1-2 working days"
      ]
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How to Convert Your Account
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Follow these simple steps to enable DBT on your Aadhaar linked account and ensure you receive your scholarships without any delays.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <Card key={step.number} className="bg-gradient-card shadow-soft border-border/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <Badge variant="outline" className="mb-2">
                        Step {step.number}
                      </Badge>
                      <CardTitle className="text-lg text-foreground">
                        {step.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                        <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <img 
              src={conversionSteps} 
              alt="Step-by-step conversion process"
              className="w-full h-auto rounded-lg shadow-medium"
            />
            
            <Card className="bg-success/5 border-success/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Download className="w-6 h-6 text-success" />
                  <h3 className="text-lg font-semibold text-foreground">
                    Quick Reference Guide
                  </h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Download our printable guide with all the steps and required documents.
                </p>
                <Button variant="success" className="w-full">
                  Download PDF Guide
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsGuide;