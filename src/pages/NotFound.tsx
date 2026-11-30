import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page Not Found" />
      <div className="container flex flex-col items-center justify-center py-32 text-center">
        <p className="font-heading text-6xl font-bold text-primary">404</p>
        <h1 className="mt-4 font-heading text-2xl font-bold">Page Not Found</h1>
        <p className="mt-2 text-muted-foreground max-w-md">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Button asChild className="mt-8" variant="hero">
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </>
  );
}