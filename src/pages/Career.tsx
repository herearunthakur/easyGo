import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapPin, Briefcase, ChevronRight } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { CareerForm } from "@/components/forms/CareerForm";
import { useCareerPositions } from "@/hooks/useCareerPositions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Career() {
  const { positions, loading } = useCareerPositions();
  const [searchParams] = useSearchParams();
  const applyPosition = searchParams.get("apply") ?? undefined;

  useEffect(() => {
    if (applyPosition && window.location.hash === "#apply") {
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [applyPosition]);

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
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading openings…</p>
            ) : (
              <div className="space-y-4">
                {positions.map((job) => (
                  <Link key={job.id} to={`/career/${job.id}`}>
                    <Card className="hover:shadow-card hover:border-primary/40 transition-all group">
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {job.title}
                          </CardTitle>
                          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary shrink-0" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{job.summary}</p>
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                          <Badge variant="secondary">{job.type}</Badge>
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" /> {job.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" /> {job.location}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div id="apply">
            <Card>
              <CardHeader>
                <CardTitle>Apply for a Job</CardTitle>
                {applyPosition && (
                  <p className="text-sm text-muted-foreground">
                    Applying for:{" "}
                    <span className="text-primary font-medium">
                      {positions.find((p) => p.id === applyPosition)?.title ?? applyPosition}
                    </span>
                  </p>
                )}
              </CardHeader>
              <CardContent>
                <CareerForm defaultPosition={applyPosition} />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}