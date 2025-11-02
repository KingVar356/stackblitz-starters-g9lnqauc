import { dogProfile, healthRecords } from "@/lib/mockData";
import Layout from "@/components/Layout";
import PremiumBadge from "@/components/PremiumBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, Plus, TrendingUp, Calendar, AlertCircle, Crown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const weightData = [
  { date: "Jan", weight: 30 },
  { date: "Feb", weight: 30.5 },
  { date: "Mar", weight: 31 },
  { date: "Apr", weight: 31.5 },
  { date: "May", weight: 32 },
];

export default function Health() {
  return (
    <Layout>
      <div className="p-4 md:ml-64 md:p-8">
        {/* Header with Premium Badge */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-foreground">Health Tracker</h1>
            <PremiumBadge />
          </div>
          <p className="text-muted-foreground">
            Track {dogProfile.name}'s health activities, weight, and overall wellness
          </p>
        </div>

        {/* Health Score Card */}
        <Card className="mb-6 bg-gradient-to-br from-success/20 to-success/5 border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1">Overall Health Score</p>
                <div className="flex items-center gap-3">
                  <p className="text-4xl font-bold text-success">{dogProfile.healthScore}%</p>
                  <Badge variant="default" className="bg-success text-success-foreground">
                    Excellent
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Based on activity, nutrition, and medical records
                </p>
              </div>
              <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center">
                <Activity className="h-8 w-8 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weight Tracking */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Weight Progress
              </span>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Log Weight
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="date" 
                    className="text-xs"
                    stroke="hsl(var(--muted-foreground))"
                  />
                  <YAxis 
                    domain={[28, 34]}
                    className="text-xs"
                    stroke="hsl(var(--muted-foreground))"
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--primary))", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">Current</p>
                <p className="text-xl font-bold text-foreground">{dogProfile.weight}kg</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-success/10">
                <p className="text-sm text-muted-foreground">Change</p>
                <p className="text-xl font-bold text-success">+2kg</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">Ideal</p>
                <p className="text-xl font-bold text-foreground">30-34kg</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Activity Log */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-secondary" />
                Recent Activities
              </span>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Log Activity
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {healthRecords.map((record) => {
              const getTypeIcon = () => {
                switch (record.type) {
                  case "meal":
                    return "🍽️";
                  case "walk":
                    return "🚶";
                  case "vet-visit":
                    return "🏥";
                  case "symptom":
                    return "⚠️";
                  default:
                    return "📝";
                }
              };

              const getTypeColor = () => {
                switch (record.type) {
                  case "meal":
                    return "bg-success/10 border-success/20";
                  case "walk":
                    return "bg-primary/10 border-primary/20";
                  case "vet-visit":
                    return "bg-secondary/10 border-secondary/20";
                  case "symptom":
                    return "bg-destructive/10 border-destructive/20";
                  default:
                    return "bg-muted border-border";
                }
              };

              return (
                <div
                  key={record.id}
                  className={`p-4 rounded-lg border ${getTypeColor()}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{getTypeIcon()}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-foreground">{record.description}</p>
                        <p className="text-xs text-muted-foreground">{record.date}</p>
                      </div>
                      {record.notes && (
                        <p className="text-sm text-muted-foreground">{record.notes}</p>
                      )}
                      {record.duration && (
                        <Badge variant="outline" className="mt-2">
                          {record.duration} minutes
                        </Badge>
                      )}
                      {record.severity && (
                        <Badge variant={record.severity === "low" ? "outline" : "destructive"} className="mt-2">
                          {record.severity} severity
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Premium Features Teaser */}
        <Card className="bg-gradient-to-br from-premium/20 to-premium/5 border-premium/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-premium/20 flex items-center justify-center">
                <Crown className="h-6 w-6 text-premium" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground mb-2">
                  Unlock Full Health Tracking
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get detailed health analytics, symptom tracking, medication reminders, and cloud backup
                </p>
                <Button className="bg-premium text-premium-foreground hover:bg-premium/90">
                  Upgrade to Premium - ₹499/year
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
