import { categoryLabels, categories, type ProductCategory } from "@/data/products";
import { cn } from "@/lib/utils";

type CategoryFilterProps = {
  active: ProductCategory | "all";
  onChange: (category: ProductCategory | "all") => void;
};

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  const options: { id: ProductCategory | "all"; label: string }[] = [
    { id: "all", label: "All Products" },
    ...categories.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            active === opt.id
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background hover:border-primary/50 hover:text-primary",
          )}
        >
          {opt.id === "all" ? opt.label : categoryLabels[opt.id as ProductCategory] || opt.label}
        </button>
      ))}
    </div>
  );
}