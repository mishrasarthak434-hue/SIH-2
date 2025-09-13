import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";

const ComparisonSection = () => {
  return (
    <section id="comparison" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Know the Critical Difference
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Many students face scholarship delays because they don't understand the difference between these two account types. Learn why DBT enabled accounts are essential.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Aadhaar Linked Account */}
          <Card className="bg-gradient-card border-warning/20 shadow-medium">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 mx-auto bg-warning/10 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-8 h-8 text-warning" />
              </div>
              <CardTitle className="text-2xl text-foreground">
                Aadhaar Linked Account
              </CardTitle>
              <Badge variant="outline" className="border-warning text-warning">
                Not Sufficient for Scholarships
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Basic Aadhaar number is linked to bank account</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Can be used for identity verification</span>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Cannot receive government subsidies directly</span>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Scholarship payments will be rejected</span>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Causes delays in disbursement</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* DBT Enabled Account */}
          <Card className="bg-gradient-card border-success/20 shadow-medium">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 mx-auto bg-success/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
              <CardTitle className="text-2xl text-foreground">
                DBT Enabled Aadhaar Seeded Account
              </CardTitle>
              <Badge variant="outline" className="border-success text-success">
                Required for Scholarships
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Aadhaar is properly seeded with account details</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Enabled for Direct Beneficiary Transfer (DBT)</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Can receive government scholarships directly</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Faster, transparent payment process</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">No delays in scholarship disbursement</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-info/10 border border-info/20 rounded-lg p-6 max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-info mb-2">
              Important Notice
            </h3>
            <p className="text-foreground">
              <strong>All scholarship payments</strong> under Pre-Matric and Post-Matric schemes for SC students are made ONLY through DBT enabled Aadhaar seeded bank accounts. Having just an Aadhaar linked account will result in payment failure and delays.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;