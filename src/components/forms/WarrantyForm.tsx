import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function WarrantyForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Warranty registered!", {
        description: "This is a demo form. Backend integration coming in Phase 2.",
      });
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="customerName">Full Name</Label>
          <Input id="customerName" name="customerName" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="product">Product</Label>
          <select
            id="product"
            name="product"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Select product</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="serial">Serial Number</Label>
          <Input id="serial" name="serial" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="purchaseDate">Purchase Date</Label>
        <Input id="purchaseDate" name="purchaseDate" type="date" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="issue">Issue Description (optional)</Label>
        <Textarea id="issue" name="issue" placeholder="Describe any issues..." />
      </div>
      <Button type="submit" variant="hero" disabled={loading}>
        {loading ? "Registering..." : "Register Warranty"}
      </Button>
    </form>
  );
}