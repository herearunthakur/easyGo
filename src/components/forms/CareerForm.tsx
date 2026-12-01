import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { careerPositions } from "@/data/careers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type CareerFormProps = {
  defaultPosition?: string;
};

export function CareerForm({ defaultPosition }: CareerFormProps) {
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState(defaultPosition ?? "");

  useEffect(() => {
    if (defaultPosition) {
      setPosition(defaultPosition);
    }
  }, [defaultPosition]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Application submitted!", {
        description: "This is a demo form. Resume upload will be enabled in Phase 2.",
      });
      (e.target as HTMLFormElement).reset();
      if (defaultPosition) setPosition(defaultPosition);
      else setPosition("");
    }, 600);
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
      <div className="space-y-2">
        <Label htmlFor="position">Position</Label>
        <select
          id="position"
          name="position"
          required
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="">Select a position</option>
          {careerPositions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="resume">Upload Resume</Label>
        <Input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" />
        <p className="text-xs text-muted-foreground">PDF or Word document (demo — not uploaded)</p>
      </div>
      <Button type="submit" variant="hero" disabled={loading}>
        {loading ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}