import { MapPin, Briefcase } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { CareerForm } from "@/components/forms/CareerForm";
import { careerPositions } from "@/data/products";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Career() {
  return (
    <>
      <PageMeta title="Careers" description="Join EasyGo Technologies — open positions in Pune." />

      <section className="bg-muted/30 py-12 md:py-16 border-b">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-bold">Careers</h1>
          <p className="mt-2 text-muted-foreground">Build the future of electronics and IoT with us.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-xl font-semibold mb-6">Job Vacancies</h2>
            <div className="space-y-4">
              {careerPositions.map((job) => (
                <Card key={job.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <Badge>{job.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-4 w-4" /> {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {job.location}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Apply for a Job</CardTitle>
              </CardHeader>
              <CardContent>
                <CareerForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}