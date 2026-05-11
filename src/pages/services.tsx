import { motion } from "framer-motion";
import { FileSearch, FileSpreadsheet, ClipboardList, BriefcaseBusiness, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo";

export function Services() {
  const services = [
    {
      id: "audit-assurance",
      title: "Audit & Assurance",
      icon: <FileSearch className="w-10 h-10" />,
      desc: "Comprehensive and independent assessment of your financial statements and processes to ensure accuracy, integrity, and compliance with applicable accounting and regulatory standards.",
      why: "Our audit approach is risk-focused and insight-driven. We don’t just validate figures—we evaluate systems, identify gaps, and provide practical recommendations that enhance operational efficiency and reinforce financial controls.",
      features: ["External Audit", "Review and Compilation Services", "Agreed-upon Procedures", "Accounting Consultation"]
    },
    {
      id: "taxcorp-services",
      title: "Tax & Corporate Services",
      icon: <FileSpreadsheet className="w-10 h-10" />,
      desc: "End-to-end tax and corporate support services designed to ensure compliance, optimize tax positions, and streamline your business operations.",
      why: "We provide proactive tax and corporate solutions tailored to your business needs. From compliance and filings to structuring and advisory, we help minimize risks, improve tax efficiency, and ensure your company operates within the evolving regulatory landscape.",
      features: ["Tax Advisory", "Tax Compliance", "Tax Planning Engagements", "Estate Planning", "Company Incorporation", "Corporate Restructuring"]
    },
    {
      id: "advisory-services",
      title: "Advisory Services",
      icon: <ClipboardList className="w-10 h-10" />,
      desc: "Strategic advisory solutions that help businesses navigate challenges, improve performance, and achieve sustainable growth.",
      why: "Our advisory services focus on delivering practical insights and forward-thinking solutions. We work closely with your team to analyze key areas of your business, identify opportunities, and implement strategies that enhance efficiency, profitability, and long-term success.",
      features: ["Strategic Planning", "Project Profit Study", "Business Strategy and Performance Improvement", "Financial Analysis and Forecasting"]
    },
    {
      id: "other-services",
      title: "Specialized Business & Regulatory Services",
      icon: <BriefcaseBusiness className="w-10 h-10" />,
      desc: "Comprehensive support for regulatory compliance, government registrations, and specialized business processes to help organizations operate smoothly across multiple sectors.",
      why: "We provide end-to-end assistance for specialized regulatory and operational requirements that go beyond traditional accounting services. From tax refund processing and government registrations to real estate account management and funding facilitation, our team—together with our partner, OOA Solutions Inc.—ensures efficient execution, compliance, and reliable support for your business needs.",
      features: ["Tax Refund Processing (VAT and Creditable Withholding Tax)", "Government Registrations and Compliance (IPO, DOLE, FDA/BFAD, SIRV)", "Foreign Work Permit and Business Licensing Assistance", "Real Estate Account and Portfolio Management (via OOA Solutions Inc.)", "Loan Processing, Funding Sourcing, and Financial Facilitation", "Property Documentation, Title Transfer, and Tax Compliance Services"]
    }
  ];

  return (
    <main className="min-h-screen pt-32 pb-24">
      <Seo
        title="CPA Services — Audit, Review & Accounting Consultation"
        description="OO & Associates offers external audits, review and compilation services, agreed-upon procedures, and accounting consultation for businesses across the Philippines."
        path="/services"
      />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Expertise That Drives Growth</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Comprehensive financial services delivered with uncompromising precision and strategic insight.
          </p>
        </motion.div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="lg:w-1/2 w-full">
                <div className="bg-card border border-border p-10 rounded-3xl shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/10 transition-colors duration-500" />
                  
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 relative z-10">
                    {service.icon}
                  </div>
                  
                  <h2 className="text-3xl font-bold mb-4 relative z-10">{service.title}</h2>
                  <p className="text-lg text-foreground/80 leading-relaxed mb-8 relative z-10">
                    {service.desc}
                  </p>
                  
                  <div className="space-y-3 relative z-10">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="font-medium text-foreground/90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2 w-full space-y-6">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold tracking-wider uppercase mb-2">
                  Why OO & Associates
                </div>
                <h3 className="text-2xl font-bold leading-tight">Reliable audits that build trust, strengthen accountability, and support better business decisions.</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {service.why}
                </p>
                <div className="pt-4">
                  <Link href={`/contact?service=${service.id}`}>
                    <Button variant="link" className="px-0 text-primary hover:text-primary/80 text-lg font-semibold h-auto">
                      Inquire about this service <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 bg-primary text-primary-foreground rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Not sure which service you need?</h2>
          <p className="text-primary-foreground/80 text-xl max-w-2xl mx-auto mb-10">
            Schedule a diagnostic consultation with one of our partners to assess your business requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="rounded-full px-10 h-14 text-lg font-bold">
              Book a Consultation
            </Button>
          </Link>
        </motion.div>

      </div>
    </main>
  );
}
