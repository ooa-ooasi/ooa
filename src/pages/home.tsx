import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, TrendingUp, Users, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Seo } from "@/components/seo";

const SLIDES = [
  {
    img: "/public/images/hero-bg.png",
    heading: <>Precise Expertise.<br /><span className="text-primary">Human Perspective.</span></>,
    sub: "Step into the private office of a partner who has solved every financial problem you'll ever face. We deliver uncompromising accuracy with genuine care for your business health.",
  },
  {
    img: "/public/images/hero1-bg.png",
    heading: <>Excellence Recognized.<br /><span className="text-primary">Futures Elevated.</span></>,
    sub: "Honoring our leaders and partners for their invaluable contributions to advancing excellence in our services.",
  },
  {
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    heading: <>Trusted by<br /><span className="text-primary">100+ Businesses.</span></>,
    sub: "From emerging startups to established enterprises, we deliver the financial clarity that drives confident decisions and sustainable growth.",
  },
  {
    img: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=2070&auto=format&fit=crop",
    heading: <>SEC-Accredited<br /><span className="text-primary">Always Compliant.</span></>,
    sub: "Fully accredited by the Securities and Exchange Commission, we uphold the highest standards of professional ethics and regulatory compliance.",
  },
  {
    img: "https://images.unsplash.com/photo-1503844912657-8f60404b429f?q=80&w=2070&auto=format&fit=crop",
    heading: <>A Strong Foundation<br /><span className="text-primary">Market Analysis & Statistics.</span></>,
    sub: "Our team has deep expertise in market dynamics, analysis, and statistics. We identify trends, evaluate market potential, and forecast future behavior—allowing us to create strategies grounded in real data and designed for success.",
  },
  {
    img: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?q=80&w=2070&auto=format&fit=crop",
    heading: <>A Support for You<br /><span className="text-primary">Accounting & Management.</span></>,
    sub: "At OO & Associates, we provide reliable, end-to-end business solutions. Our services include bookkeeping, financial reporting, tax preparation, payroll, and strategic consulting—delivered efficiently using modern tools and best practices, all tailored to your needs.",
  },
  {
    img: "https://images.unsplash.com/photo-1648403818590-2449a6a019b1?q=80&w=2070&auto=format&fit=crop",
    heading: <>Ready to Help You<br /><span className="text-primary">Financial Analysis & Consulting.</span></>,
    sub: "We offer expert financial analysis and advisory services to help you make informed decisions, improve performance, and reach your goals. Our approach is personalized, ensuring you get the insights and support needed to succeed.",
  },
];

export function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);

  return (
    <main className="min-h-screen">
      <Seo
        title="Certified Public Accountants Philippines"
        description="OO & Associates is a SEC-accredited CPA firm in the Philippines offering external audits, review & compilation, agreed-upon procedures, and accounting consultation. Precise expertise, human perspective."
        path="/"
      />
      {/* Hero Slider */}
      <section className="relative h-screen min-h-[600px] flex items-center pt-20 overflow-hidden">

        {/* Slides */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <img
              src={SLIDES[current].img}
              alt="Hero background"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
          </motion.div>
        </AnimatePresence>

        {/* Content */}
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary-foreground border border-primary/30 text-sm font-medium mb-6">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Trusted CPA Firm in the Philippines
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                  {SLIDES[current].heading}
                </h1>
                <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
                  {SLIDES[current].sub}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="/contact">
                    <Button size="lg" className="rounded-full px-8 text-base font-semibold h-14" data-testid="btn-hero-contact">
                      Schedule a Consultation
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold h-14 bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white" data-testid="btn-hero-services">
                      Explore Our Services <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "bg-primary w-8" : "bg-white/40 w-2 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Trust Signals Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold mb-4"
            >
              Why Businesses Choose Us
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              We combine decades of rigorous technical experience with a modern, client-centric approach to financial health.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="h-8 w-8 text-primary" />,
                title: "Uncompromising Integrity",
                desc: "SEC-accredited and fully compliant with the highest standards of data privacy and professional ethics."
              },
              {
                icon: <Users className="h-8 w-8 text-primary" />,
                title: "Client-Centric Approach",
                desc: "You are not just a ledger. We build long-term relationships based on deep understanding of your operational realities."
              },
              {
                icon: <TrendingUp className="h-8 w-8 text-primary" />,
                title: "Decades of Experience",
                desc: "With 20+ years serving Philippine businesses across diverse industries, we bring strategic insight to every engagement."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Disabled 
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          >
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by over 100+ satisfied clients.</h2>
              <p className="text-muted-foreground text-lg">Hear from the business leaders who rely on our expertise.</p>
            </div>
            <div className="flex gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-1">30+</div>
                <div className="text-sm font-medium text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-1">100+</div>
                <div className="text-sm font-medium text-muted-foreground">Active Clients</div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "OO & Associates completely transformed our financial reporting structure. They bring a level of clarity and precision that gave our board immense confidence during our recent expansion.",
                name: "Maria Santos",
                role: "CFO, Metro Logistics Inc."
              },
              {
                quote: "What sets them apart is how much they care. They don't just audit our numbers; they take the time to explain the strategic implications. Truly a partner in our growth.",
                name: "Carlos Reyes",
                role: "Founder, TechSolutions PH"
              },
              {
                quote: "Finding a CPA firm that is both technically rigorous and highly approachable is rare. Their team handles our complex compliance requirements with exceptional professionalism.",
                name: "Elena Villanueva",
                role: "Managing Director, Apex Retail Group"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-between"
              >
                <div className="mb-8">
                  <div className="flex gap-1 text-primary mb-6">
                    {[1,2,3,4,5].map(star => <StarIcon key={star} />)}
                  </div>
                  <p className="text-foreground/80 leading-relaxed italic">"{testimonial.quote}"</p>
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Resources Teaser */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                <BookOpen className="w-4 h-4" />
                From Our Experts
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Tax Tips & Accounting Insights</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Expert guidance on Philippine tax compliance, audit preparation, and sound financial management.
              </p>
            </div>
            <Link href="/resources">
              <Button variant="outline" className="rounded-full px-6 shrink-0">
                View All Articles <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                category: "Tax Planning",
                title: "Year-End Tax Checklist for Philippine SMEs",
                excerpt: "Essential steps every small and medium enterprise should complete before the fiscal year closes to minimize liability and avoid BIR penalties.",
                slug: "year-end-tax-checklist-philippine-smes",
                readTime: "6 min read"
              },
              {
                category: "Audit Preparation",
                title: "How to Prepare Your Business for an External Audit",
                excerpt: "A practical, step-by-step guide to organizing your financial records, internal controls, and documentation before your auditors arrive.",
                slug: "how-to-prepare-for-external-audit",
                readTime: "8 min read"
              },
              {
                category: "Accounting Advice",
                title: "Understanding the New PFRS for SMEs Updates",
                excerpt: "Key changes to Philippine Financial Reporting Standards affecting small and medium entities and what they mean for your financial statements.",
                slug: "pfrs-for-smes-updates-2025",
                readTime: "7 min read"
              }
            ].map((article, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/resources/${article.slug}`}>
                  <div className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col cursor-pointer">
                    <div className="p-7 flex flex-col flex-1">
                      <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3">{article.category}</span>
                      <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors leading-snug">{article.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed flex-1">{article.excerpt}</p>
                      <div className="flex items-center gap-2 mt-5 pt-5 border-t border-border">
                        <span className="text-xs text-muted-foreground">{article.readTime}</span>
                        <span className="text-xs text-muted-foreground ml-auto group-hover:text-primary transition-colors flex items-center gap-1">
                          Read article <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center bg-card p-12 md:p-16 rounded-3xl border border-border shadow-xl"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to secure your financial future?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Partner with a team that brings decades of expertise, uncompromising precision, and a genuine commitment to your success.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-full px-10 h-14 text-lg font-semibold" data-testid="btn-bottom-cta">
                Contact Our Partners
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );
}
