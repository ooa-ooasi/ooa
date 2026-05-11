import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { Seo } from "@/components/seo";

export function About() {
  const team = [
    {
      name: "Wilfredo Uy",
      title: "Managing Partner",
      desc: "\"Fred\" A seasoned finance professional. He began his career at Golay Buchel Philippines Incorporated, a Swiss manufacturing company, as their accountant. He then transitioned to Extraordinary Development Corporation, where he first led the Customer Management group, overseeing client account status. He later headed their Financial Accounting Section. Fred is a Certified Public Accountant and a graduate of De La Salle University, where he earned his Bachelor of Science in Commerce degree, majoring in Accounting.",
      img: "/public/images/team-1.png",
      creds: "CPA, MBA"
    },
    {
      name: "Maila M. Paredes",
      title: "Senior Partner",
      desc: "\"Myla\", is a highly experienced auditing professional. Before becoming a partner in 2005, she honed her skills at SGV & Company, CPAs, where she gained five years of valuable auditing experience. She then established and led the Internal Audit Department at Extraordinary Development Corporation for nearly six years. Mai also provided project consultancy to BPO International Inc. A consistent high-achiever, she graduated Cum Laude from the Polytechnic University of the Philippines in 1991 and passed the CPA board exam that same year. She furthered her professional development by completing the Executive Training Program sponsored by EDC in 1999.",
      img: "/public/images/team-2.png",
      creds: "CPA"
    },
    {
      name: "Laarni M. Aquino",
      title: "Senior Partner",
      desc: "\"Arni\", is a seasoned auditing professional. She began her career in 2007 at the firm, quickly rising through the ranks from audit associate to audit manager in just six years, gaining extensive audit experience. In 2013, she became a Junior Partner. Before joining the firm, Arni served as Comptroller at Royal Accent Group of Companies for four years. She graduated Cum Laude from the Polytechnic University of the Philippines in 2002 and passed the CPA board exam later that year.",
      img: "/public/images/team-4.png",
      creds: "CPA"
    },
    {
      name: "Domingo S. Vitales, Jr.",
      title: "Senior Partner",
      desc: "\"Jayar\", is a experienced auditing professional. He began his audit career with the firm in June 2006, working his way up from Audit Associate to Audit Manager while handling a variety of clients. After gaining over nine years of valuable experience, he was promoted to Junior Partner in 2016. Jayar graduated from Central Luzon State University (CLSU) in April 2005 and passed the CPA board exam in May 2006.",
      img: "/public/images/team-3.png",
      creds: "CPA"
    },
    {
      name: "Junabelle M. Angeles",
      title: "Junior Partner",
      desc: "\"Juna\", a rising star in the auditing field. She joined the firm as a junior auditor in December 2015 and quickly advanced, achieving the position of Junior Partner in May 2022. Junabelle graduated Cum Laude from Batangas State University ARASOF Campus in April 2015 and passed the CPA Board Examination that October.",
      img: "/public/images/team-2.png",
      creds: "CPA"
    },    
  ];

  return (
    <main className="min-h-screen pt-32 pb-24">
      <Seo
        title="About Us — Our Team & Story"
        description="Meet the certified public accountants behind OO & Associates. Over 20 years serving Philippine businesses with integrity, precision, and a genuine commitment to your financial success."
        path="/about"
      />
      {/* Story Section */}
      <section className="container mx-auto px-4 md:px-6 mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Humanizing Financial Expertise</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are not just accountants. We are strategic partners deeply invested in the operational reality of your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden relative border border-border shadow-xl">
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                alt="Professional office environment"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-foreground/80 leading-relaxed">
                Founded over three decades ago in July 1996, OO & Associates (OOA) started as a partnership among three Certified Public Accountants with extensive experience in both private and public practice. Built on the belief that accounting services should go beyond routine compliance, the firm was established to provide strategic, value-driven solutions tailored to each client’s needs.<br /><br />
                Over the years, OOA has grown to a team of around 130 professionals, expanding its partnership with qualified CPAs since 2005. Today, the firm offers a wide range of services, including audit and assurance, tax and corporate services, advisory, and assistance with government regulatory requirements—continuing its commitment to delivering insightful and reliable support to businesses.
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-foreground/80 leading-relaxed">
                To deliver uncompromising technical precision while maintaining a deeply human, client-centric approach. We believe that behind every ledger is a human endeavor, and our role is to protect and nurture that endeavor through flawless financial stewardship.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-foreground/80 leading-relaxed">
                To be a trusted leader in the accounting industry, recognized for combining technical excellence with a deeply human, client-centered approach—delivering innovative solutions while building enduring partnerships and safeguarding the long-term success of every client we serve.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/50 py-24 mb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Values</h2>
            <p className="text-muted-foreground">The principles that govern every decision, audit, and consultation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Precision", desc: "Exacting accuracy in every figure. We leave nothing to assumption." },
              { title: "Integrity", desc: "Unwavering ethical standards. Our reputation is our most valuable asset." },
              { title: "Empathy", desc: "Understanding the people behind the businesses we serve." }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl mb-6">
                  0{i + 1}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
          <p className="text-muted-foreground text-lg">Meet the experts dedicated to your financial health.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                <img 
                  src={member.img} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#0A66C2] hover:bg-primary hover:text-white transition-colors shadow-lg">
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-primary font-medium">{member.title}</p>
                </div>
                <span className="text-xs font-bold px-2 py-1 bg-muted rounded text-muted-foreground">{member.creds}</span>
              </div>
              <p className="text-sm text-foreground/70 leading-relaxed">{member.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
