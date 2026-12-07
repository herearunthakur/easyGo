import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { company } from "@/data/company";
import { footerQuickLinks, productNav } from "@/data/navigation";
import { VisitorCounter } from "@/components/layout/VisitorCounter";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & contact */}
          <div>
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="EasyGo Technologies"
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-2 text-sm text-secondary-foreground/80">{company.tagline}</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <span className="text-secondary-foreground/80">{company.address.full}</span>
              </li>
              <li>
                <a href={company.phoneHref} className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4 text-primary" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="h-4 w-4 text-primary" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-secondary-foreground/80 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              {productNav.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-secondary-foreground/80 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Find Us</h4>
            <div className="overflow-hidden rounded-lg border aspect-video">
              <iframe
                title="EasyGo Technologies location"
                src={company.mapEmbed}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-secondary-foreground/20 pt-6 text-center text-sm text-secondary-foreground/60">
          © {new Date().getFullYear()} EasyGo Technologies. All rights reserved.
          <VisitorCounter />
        </div>
      </div>
    </footer>
  );
}