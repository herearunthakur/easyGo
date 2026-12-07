import { useState } from "react";
import { toast } from "sonner";
import { assetUrl } from "@/lib/api/transform";
import { searchWarranty } from "@/lib/api/services";
import type { WarrantySearchResult } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function WarrantyStatus() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [record, setRecord] = useState<WarrantySearchResult | null>(null);

  const handleCheck = async () => {
    const q = query.trim();
    if (!q) {
      toast.error("Enter a phone number or product number.");
      return;
    }
    setLoading(true);
    setRecord(null);
    try {
      const data = await searchWarranty(q);
      if (!data) {
        toast.message("No warranty record found for that query.");
        return;
      }
      setRecord(data);
    } catch {
      toast.error("Failed to check warranty status.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="warrantyQuery">Phone or product number</Label>
        <Input
          id="warrantyQuery"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter registered phone or serial"
        />
      </div>
      <Button type="button" variant="outline" onClick={handleCheck} disabled={loading}>
        {loading ? "Checking..." : "Check warranty status"}
      </Button>

      {record ? (
        <dl className="rounded-lg border bg-muted/30 p-4 text-sm space-y-2">
          {record.fullName ? <Row label="Name" value={record.fullName} /> : null}
          {record.product ? <Row label="Product" value={record.product} /> : null}
          {record.productNumber ? (
            <Row label="Product number" value={record.productNumber} />
          ) : null}
          {record.phoneNumber ? <Row label="Phone" value={record.phoneNumber} /> : null}
          {record.invoice ? (
            <div>
              <dt className="font-medium text-muted-foreground">Invoice</dt>
              <dd className="mt-0.5">
                <a
                  href={assetUrl(`/uploads/${record.invoice}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  View invoice
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-0.5">{value}</dd>
    </div>
  );
}