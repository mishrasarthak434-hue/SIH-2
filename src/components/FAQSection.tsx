import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FAQSection = () => {
  const faqs = [
    {
      question: "What exactly is a DBT enabled Aadhaar seeded bank account?",
      answer: "A DBT (Direct Beneficiary Transfer) enabled Aadhaar seeded bank account is a special type of bank account where your Aadhaar number is properly linked and configured to receive government payments directly. Unlike a basic Aadhaar linked account, this account is specifically enabled to receive subsidies, scholarships, and other government benefits through the DBT system."
    },
    {
      question: "Why can't I receive scholarships with just an Aadhaar linked account?",
      answer: "An Aadhaar linked account only means your Aadhaar number is connected to your bank account for identification purposes. However, to receive government payments like scholarships, your account must be DBT enabled. The government's payment system requires this special configuration to ensure secure and direct transfer of funds to beneficiaries."
    },
    {
      question: "How long does it take to enable DBT on my account?",
      answer: "The DBT enablement process typically takes 1-2 working days after you submit the required documents at your bank. You will receive a confirmation SMS or email once your account is successfully enabled for DBT. Some banks may complete the process on the same day."
    },
    {
      question: "Is there any charge for enabling DBT on my account?",
      answer: "No, there is absolutely no charge for enabling DBT on your Aadhaar linked bank account. This is a free service provided by all banks as part of the government's digital payment initiative. If any bank asks for money, you should report it to the bank's customer service or RBI."
    },
    {
      question: "What documents do I need to bring to the bank?",
      answer: "You need to bring: (1) Original Aadhaar card or e-Aadhaar printout, (2) Your bank passbook or debit card, (3) Any government-issued photo ID as backup identification. Some banks may ask for a recent passport-size photograph as well."
    },
    {
      question: "Can I enable DBT online without visiting the bank?",
      answer: "Currently, most banks require you to visit the branch in person to enable DBT on your account. This is because they need to verify your identity and update their records securely. However, some banks are introducing online processes - check with your specific bank for their current procedures."
    },
    {
      question: "Will my existing account number change after DBT enablement?",
      answer: "No, your account number will remain exactly the same. Only the DBT functionality will be added to your existing account. All your previous transactions, balance, and account details will remain unchanged. You can continue using the same account for all your regular banking needs."
    },
    {
      question: "Which scholarships require DBT enabled accounts?",
      answer: "All centrally sponsored scholarships including Pre-Matric scholarships for SCs & Others and Post-Matric scholarships for SC students require DBT enabled accounts. Most state government scholarships and other government benefit schemes also mandate DBT enabled accounts for payment receipt."
    },
    {
      question: "What should I do if my scholarship payment is still rejected?",
      answer: "If your payment is rejected even after DBT enablement: (1) Verify with your bank that DBT is properly activated, (2) Ensure your Aadhaar details match exactly with your bank records, (3) Check that your account is active and operational, (4) Contact the scholarship portal helpline with your bank confirmation of DBT enablement."
    },
    {
      question: "Can I have DBT enabled on multiple bank accounts?",
      answer: "Yes, you can have multiple DBT enabled accounts, but for scholarship purposes, you should use only one primary account and update that account details in your scholarship application. Having multiple DBT enabled accounts doesn't cause any issues, but consistency in using one account for government payments is recommended."
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get answers to common questions about DBT enabled accounts and scholarship payments.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-card shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-foreground">
                Everything You Need to Know
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left text-foreground font-medium">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;