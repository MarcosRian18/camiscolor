import { type ProductStatus, statusLabel } from "@/data/site";
import { cn } from "@/lib/utils";

const styles: Record<ProductStatus, string> = {
  disponivel: "bg-success/90 text-accent-foreground",
  reservado: "bg-gold/90 text-accent-foreground",
  vendido: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status, className }: { status: ProductStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur",
        styles[status],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {statusLabel[status]}
    </span>
  );
}
