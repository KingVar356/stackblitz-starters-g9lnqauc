import { Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PremiumBadge() {
  return (
    <Badge variant="outline" className="border-premium text-premium-foreground bg-premium/10">
      <Crown className="h-3 w-3 mr-1" />
      Premium
    </Badge>
  );
}
