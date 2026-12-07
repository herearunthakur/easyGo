import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useCatalog } from "@/context/CatalogContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/lib/api/client";
import { registerWarranty } from "@/lib/api/services";

export function WarrantyForm() {
  const { products } = useCatalog();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const productSlug = String(fd.get("product") ?? "");
    const productName = products.find((p) => p.slug === productSlug)?.name ?? productSlug;
    const invoice = fd.get("invoice");
    if (!(invoice instanceof File) || invoice.size === 0) {
      toast.error("Please upload your purchase invoice.");
      return;
    }

    const body = new FormData();
    body.append("fullName", String(fd.get("fullName") ?? ""));
    body.append("product", productName);
    body.append("productNumber", String(fd.get("productNumber") ?? ""));
    body.append("email", String(fd.get("email") ?? ""));
    body.append("phoneNumber", String(fd.get("phoneNumber") ?? ""));
    body.append("address", String(fd.get("address") ?? ""));
    body.append("invoice", invoice);

    setLoading(true);
    try {
      const res = await registerWarranty(body);
      toast.success(res.message ?? "Warranty registered successfully!");
      form.reset();
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Could not register warranty. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" name="fullName" required />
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
          <Label htmlFor="productNumber">Product / Serial Number</Label>
          <Input id="productNumber" name="productNumber" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="phoneNumber">Phone Number</Label>
        <Input id="phoneNumber" name="phoneNumber" type="tel" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Textarea id="address" name="address" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="invoice">Upload Invoice</Label>
        <Input id="invoice" name="invoice" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
      </div>
      <Button type="submit" variant="hero" disabled={loading}>
        {loading ? "Registering..." : "Register Warranty"}
      </Button>
    </form>
  );
}