import { Link } from "wouter";
import { Facebook, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16 md:py-24 border-t border-secondary-foreground/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 inline-block">
              <img src="images/logo.webp" alt="OO & Associates logo" className="w-9 h-9 object-contain" />
              <span className="font-bold text-xl tracking-tight text-white">
                OO & Associates
              </span>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs">
              Humanizing financial expertise. We are a trusted CPA firm providing precise, reliable, and deeply cared-for financial solutions to businesses in the Philippines.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/" className="text-white/80 hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-white/80 hover:text-primary transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="text-white/80 hover:text-primary transition-colors">Services</Link>
              </li>
              <li>
                <Link href="/resources" className="text-white/80 hover:text-primary transition-colors">Resources</Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-primary transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Our Services</h3>
            <ul className="space-y-4 text-sm">
              <li className="text-white/80">Audit & Assurance</li>
              <li className="text-white/80">Tax & Corporate Services</li>
              <li className="text-white/80">Advisory</li>
              <li className="text-white/80">Other Services</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="text-white/80">
                <span className="block text-white/60 text-xs mb-1">Phone</span>
                +632-8893-7216
              </li>
              <li className="text-white/80">
                <span className="block text-white/60 text-xs mb-1">Office Hours</span>
                Mon-Sat 08:00 - 17:00
              </li>
              <li className="text-white/80">
                <span className="block text-white/60 text-xs mb-1">Email</span>
                admin@ooassociates.com
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.facebook.com/cpa.ooa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-fb"
                aria-label="Visit our Facebook page"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://ph.linkedin.com/company/oo-associates-cpa-s"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-in"
                aria-label="Visit our LinkedIn page"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>&copy; {new Date().getFullYear()} OO & Associates. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>SEC-Accredited Firm</span>
            <span>•</span>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
