import { Mail, Phone, MapPin } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { ContactForm } from "@/components/forms/ContactForm";
import { company } from "@/data/company";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Contact() {
  return (
    <>
      <PageMeta title="Contact Us" description="Get in touch with EasyGo Technologies in Pune." />

      <section className="bg-muted/30 py-12 md:py-16 border-b">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-muted-foreground">We'd love to hear from you.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Get in Touch</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Card>
                <CardContent className="flex items-start gap-3 p-4">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Phone</p>
                    <a href={company.phoneHref} className="text-sm text-muted-foreground hover:text-primary">
                      {company.phone}
                    </a>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-3 p-4">
                  <Mail className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Email</p>
                    <a href={`mailto:${company.email}`} className="text-sm text-muted-foreground hover:text-primary">
                      {company.email}
                    </a>
                  </div>
                </CardContent>
              </Card>
              <Card className="sm:col-span-2 lg:col-span-1">
                <CardContent className="flex items-start gap-3 p-4">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Address</p>
                    <p className="text-sm text-muted-foreground">{company.address.full}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="overflow-hidden rounded-lg border aspect-video">
              <iframe
                title="EasyGo office location"
                src={company.mapEmbed}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}