import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useCareerPositions } from "@/hooks/useCareerPositions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiError } from "@/lib/api/client";
import { submitJobApplication } from "@/lib/api/services";

type CareerFormProps = {
  /** Career slug from URL; used to preselect position title for the API `country` field. */
  defaultPosition?: string;
};

export function CareerForm({ defaultPosition }: CareerFormProps) {
  const { positions } = useCareerPositions();
  const [loading, setLoading] = useState(false);
  const [positionId, setPositionId] = useState(defaultPosition ?? "");

  useEffect(() => {
    if (defaultPosition) setPositionId(defaultPosition);
  }, [defaultPosition]);

  const positionTitle =
    positions.find((p) => p.id === positionId)?.title ?? "";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const resume = fd.get("resume");
    if (!(resume instanceof File) || resume.size === 0) {
      toast.error("Please upload your resume.");
      return;
    }

    const title =
      positions.find((p) => p.id === positionId)?.title ??
      String(fd.get("positionTitle") ?? "").trim();
    if (!title) {
      toast.error("Please select a position.");
      return;
    }

    const body = new FormData();
    body.append("firstname", String(fd.get("firstName") ?? ""));
    body.append("lastname", String(fd.get("lastName") ?? ""));
    body.append("email", String(fd.get("email") ?? ""));
    body.append("phone", String(fd.get("phone") ?? ""));
    body.append("address", String(fd.get("address") ?? ""));
    body.append("city", String(fd.get("city") ?? ""));
    body.append("country", title);
    body.append("resume", resume);

    setLoading(true);
    try {
      await submitJobApplication(body);
      toast.success("Application submitted successfully!");
      form.reset();
      if (defaultPosition) setPositionId(defaultPosition);
      else setPositionId("");
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Submission failed. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" name="firstName" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" name="lastName" required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input id="address" name="address" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" name="city" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="position">Position</Label>
        <select
          id="position"
          name="position"
          required
          value={positionId}
          onChange={(e) => setPositionId(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="">Select a position</option>
          {positions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
        {positionTitle ? (
          <input type="hidden" name="positionTitle" value={positionTitle} />
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="resume">Upload Resume</Label>
        <Input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" required />
        <p className="text-xs text-muted-foreground">PDF or Word document</p>
      </div>
      <Button type="submit" variant="hero" disabled={loading}>
        {loading ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}