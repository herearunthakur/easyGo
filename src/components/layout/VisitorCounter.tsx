import { useEffect, useState } from "react";
import { fetchVisitorCount } from "@/lib/api/services";

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetchVisitorCount().then(setCount);
  }, []);

  if (count == null) return null;

  return (
    <p className="mt-2 text-xs text-secondary-foreground/50">Visitor count: {count.toLocaleString("en-IN")}</p>
  );
}