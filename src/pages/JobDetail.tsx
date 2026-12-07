import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Briefcase, MapPin } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { useCareerPositions } from "@/hooks/useCareerPositions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const { getById, loading } = useCareerPositions();
  const job = id ? getById(id) : undefined;

  if (loading) {
    return (
      <div className="container py-24 text-center text-muted-foreground">Loading…</div>
    );
  }

  if (!job) {
    return (
      <div className="container py-24 text-center">
        <h1 className="font-heading text-2xl font-bold">Job not found</h1>
        <Button asChild className="mt-4">
          <Link to="/career">Back to Careers</Link>
        </Button>
      </div>
    );
  }

  const applyHref = `/career?apply=${job.id}#apply`;

  return (
    <>
      <PageMeta title={job.title} description={job.summary} />

      <section className="bg-muted/30 py-12 md:py-16 border-b">
        <div className="container max-w-3xl">
          <Link to="/career" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4">
            <ArrowLeft className="h-4 w-4" /> All openings
          </Link>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-heading text-3xl font-bold">{job.title}</h1>
              <p className="mt-2 text-muted-foreground">{job.summary}</p>
            </div>
            <Badge>{job.type}</Badge>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Briefcase className="h-4 w-4" /> {job.department}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" /> {job.location}
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container max-w-3xl">
          <div className="job-content" dangerouslySetInnerHTML={{ __html: job.descriptionHtml }} />
          <Button asChild variant="hero" size="lg" className="mt-10">
            <Link to={applyHref}>Apply for this position</Link>
          </Button>
        </div>
      </section>
    </>
  );
}