import { useState, useEffect, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, MapPin, ChevronDown, Share2, MessageCircle } from "lucide-react";
import { company } from "@/data/company";
import { mainNav, productNav } from "@/data/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setProductsOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm font-medium transition-colors hover:text-primary",
      isActive ? "text-primary" : "text-foreground/80",
    );

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-secondary text-secondary-foreground text-xs md:text-sm">
        <div className="container flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="flex flex-wrap items-center gap-3 md:gap-5">
            <a href={company.phoneHref} className="flex items-center gap-1 hover:text-primary transition-colors">
              <Phone className="h-3.5 w-3.5" />
              {company.phone}
            </a>
            <span className="hidden lg:flex items-center gap-1 text-secondary-foreground/80">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-1">{company.address.full}</span>
            </span>
          </div>
          <Link to="/contact" className="text-primary font-medium hover:underline">
            Get a Quote →
          </Link>
        </div>
      </div>

      {/* Main nav */}
      <NavShell scrolled={scrolled}>
        <nav className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0 max-w-[55vw] sm:max-w-none">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt=""
              className="h-8 w-auto shrink-0 sm:h-9"
            />
            <div className="flex flex-col items-end min-w-0 leading-tight">
              <span className="font-heading text-sm font-bold text-foreground sm:text-base whitespace-nowrap">
                {company.name}
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">
                {company.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-6">
            {mainNav.map((item) =>
              item.label === "Products" ? (
                <li key={item.href} className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}>
                  <NavLink to={item.href} className={cn(navLinkClass, "flex items-center gap-1")}>
                    Products <ChevronDown className="h-3.5 w-3.5" />
                  </NavLink>
                  {productsOpen && (
                    <div className="absolute top-full left-0 w-56 pt-1">
                      <div className="rounded-md border bg-card shadow-card py-2">
                        {productNav.map((p) => (
                          <Link
                            key={p.href}
                            to={p.href}
                            className="block px-4 py-2 text-sm hover:bg-muted hover:text-primary transition-colors"
                          >
                            {p.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <NavLink to={item.href} className={navLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <SocialLinks />
            <Button asChild variant="hero" size="sm">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-4">
                {mainNav.map((item) => (
                  <NavLink key={item.href} to={item.href} className={navLinkClass}>
                    {item.label}
                  </NavLink>
                ))}
                <Separator />
                <p className="text-xs font-semibold text-muted-foreground uppercase">Products</p>
                {productNav.map((p) => (
                  <Link key={p.href} to={p.href} className="text-sm hover:text-primary">
                    {p.label}
                  </Link>
                ))}
                <div className="pt-4">
                  <SocialLinks />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </nav>
      </NavShell>
    </header>
  );
}

function Separator() {
  return <div className="h-px bg-border" />;
}

function SocialLinks() {
  const links = [
    { href: company.social.linkedin, icon: Share2, label: "LinkedIn" },
    { href: company.social.facebook, icon: Share2, label: "Facebook" },
    { href: company.social.whatsapp, icon: MessageCircle, label: "WhatsApp" },
    { href: company.social.youtube, icon: Share2, label: "YouTube" },
  ];

  return (
    <div className="flex items-center gap-2">
      {links.map(({ href, icon: Icon, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-8 w-8 items-center justify-center rounded-full border hover:border-primary hover:text-primary transition-colors"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

function NavShell({ scrolled, children }: { scrolled: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 transition-shadow",
        scrolled && "shadow-soft",
      )}
    >
      {children}
    </div>
  );
}