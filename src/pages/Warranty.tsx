import { PageMeta } from "@/components/PageMeta";
import { WarrantyForm } from "@/components/forms/WarrantyForm";
import { WarrantyStatus } from "@/components/forms/WarrantyStatus";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const warrantyPoints = [
  {
    title: "Standard Warranty",
    text: "All EasyGo products come with a 12-month standard warranty covering manufacturing defects from the date of purchase.",
  },
  {
    title: "Extended Coverage",
    text: "Extended warranty plans are available for industrial deployments. Contact us for commercial terms.",
  },
  {
    title: "Support",
    text: "Our technical team provides remote diagnostics and on-site support for registered warranty claims.",
  },
];

export default function Warranty() {
  return (
    <>
      <PageMeta title="Warranty" description="EasyGo product warranty information and registration." />

      <section className="bg-muted/30 py-12 md:py-16 border-b">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-bold">Warranty</h1>
          <p className="mt-2 text-muted-foreground">Product protection and registration.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            {warrantyPoints.map((point) => (
              <Card key={point.title}>
                <CardHeader>
                  <CardTitle className="text-lg">{point.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{point.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Check Warranty Status</CardTitle>
              </CardHeader>
              <CardContent>
                <WarrantyStatus />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Register Your Product</CardTitle>
              </CardHeader>
              <CardContent>
                <WarrantyForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}