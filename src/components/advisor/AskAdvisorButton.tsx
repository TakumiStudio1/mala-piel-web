"use client";

import { useAdvisorStore } from "@/stores/advisor-store";
import { Button } from "@/components/ui/Button";

export function AskAdvisorButton({ className }: { className?: string }) {
  const open = useAdvisorStore((s) => s.open);
  return (
    <Button variant="outline" onClick={open} fullWidth className={className}>
      Preguntar a LA HUELLA
    </Button>
  );
}
