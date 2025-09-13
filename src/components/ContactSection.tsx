import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Need Help?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Contact us for assistance with DBT account enablement or scholarship-related queries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Helpline */}
          <Card className="bg-gradient-card shadow-soft border-primary/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl text-foreground">
                Scholarship Helpline
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Call our dedicated helpline for immediate assistance
              </p>
              <div className="space-y-2">
                <p className="text-lg font-semibold text-foreground">1800-XXX-XXXX</p>
                <p className="text-sm text-muted-foreground">Toll-free</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Mon-Fri: 9 AM - 6 PM</span>
              </div>
              <Button variant="default" className="w-full">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </CardContent>
          </Card>

          {/* Email Support */}
          <Card className="bg-gradient-card shadow-soft border-secondary/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <Mail className="w-8 h-8 text-secondary" />
              </div>
              <CardTitle className="text-xl text-foreground">
                Email Support
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Send us your queries via email for detailed assistance
              </p>
              <div className="space-y-2">
                <p className="text-lg font-semibold text-foreground">support@scholarship.gov.in</p>
                <p className="text-sm text-muted-foreground">We respond within 24 hours</p>
              </div>
              <Button variant="secondary" className="w-full">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </Button>
            </CardContent>
          </Card>

          {/* Regional Office */}
          <Card className="bg-gradient-card shadow-soft border-accent/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <CardTitle className="text-xl text-foreground">
                Regional Office
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Visit your nearest SCD-V Division office
              </p>
              <div className="space-y-2">
                <p className="text-sm text-foreground">
                  Social Justice & Empowerment Department
                </p>
                <p className="text-sm text-muted-foreground">
                  Find your nearest office
                </p>
              </div>
              <Button variant="outline" className="w-full">
                <MapPin className="w-4 h-4 mr-2" />
                Find Office
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Resources */}
        <div className="mt-16">
          <Card className="bg-info/5 border-info/20 max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-foreground">
                Additional Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Official Portals</h3>
                  <div className="space-y-3">
                    <Button variant="ghost" className="w-full justify-start">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      National Scholarship Portal
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      DBT Portal - PFMS
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Aadhaar Self Service Portal
                    </Button>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button variant="info" className="w-full">
                      Check Application Status
                    </Button>
                    <Button variant="success" className="w-full">
                      Download Forms
                    </Button>
                    <Button variant="warning" className="w-full">
                      Report Issues
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;