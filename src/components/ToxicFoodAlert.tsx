import { AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ToxicFoodAlertProps {
  foods: Array<{
    food_name: string;
    severity_level: string;
    symptoms: string;
    safe_alternatives: string;
  }>;
}

export default function ToxicFoodAlert({ foods }: ToxicFoodAlertProps) {
  const getSeverityColor = (severity: string) => {
    if (severity === "fatal" || severity === "severe") return "bg-destructive text-destructive-foreground";
    if (severity === "moderate" || severity === "moderate_to_severe") return "bg-secondary text-secondary-foreground";
    return "bg-muted text-muted-foreground";
  };

  return (
    <Card className="border-destructive/20 bg-destructive/5">
      <CardContent className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground mb-1">⚠️ Toxic Foods Warning</h3>
            <p className="text-sm text-muted-foreground">
              These foods are TOXIC to dogs. Keep them out of reach at all times.
            </p>
          </div>
        </div>
        
        <div className="space-y-3">
          {foods.slice(0, 5).map((food, index) => (
            <div key={index} className="p-3 rounded-lg bg-card border border-border">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-foreground">{food.food_name}</h4>
                <Badge className={getSeverityColor(food.severity_level)}>
                  {food.severity_level.replace("_", " ").toUpperCase()}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                <strong>Symptoms:</strong> {food.symptoms}
              </p>
              <p className="text-xs text-success">
                <strong>Safe alternatives:</strong> {food.safe_alternatives}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 rounded-lg bg-muted">
          <p className="text-xs text-muted-foreground">
            <strong>Emergency:</strong> If your dog eats any toxic food, contact your vet immediately. 
            Time is critical - don't wait for symptoms to appear.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
