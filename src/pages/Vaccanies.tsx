import { vaccinations } from "@/lib/mockData";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Syringe, CheckCircle2, Clock, AlertCircle } from "lucide-react";

export default function Vaccines() {
  return (
    <Layout>
      <div className="p-4 md:ml-64 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Vaccination Timeline</h1>
          <p className="text-muted-foreground">
            Keep track of all vaccinations and never miss a due date
          </p>
        </div>

        {/* Summary Card */}
        <Card className="mb-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1">Vaccination Status</p>
                <div className="flex items-center gap-3">
                  <p className="text-3xl font-bold text-foreground">5 of 6</p>
                  <Badge variant="default" className="bg-success text-success-foreground">
                    Up to date
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  1 vaccine due soon - Check timeline below
                </p>
              </div>
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Syringe className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <div className="space-y-4">
          {vaccinations.map((vaccine, index) => {
            const isCompleted = vaccine.status === "completed";
            const isDueSoon = vaccine.status === "due-soon";
            const isPending = vaccine.status === "pending";

            return (
              <Card key={vaccine.id} className="relative">
                <CardContent className="p-6">
                  {/* Timeline connector */}
                  {index < vaccinations.length - 1 && (
                    <div className="absolute left-[47px] top-[70px] w-0.5 h-full bg-border" />
                  )}

                  <div className="flex items-start gap-4">
                    {/* Status Icon */}
                    <div
                      className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? "bg-success/20"
                          : isDueSoon
                          ? "bg-secondary/20"
                          : "bg-muted"
                      }`}
                    >
                      {isCompleted && <CheckCircle2 className="h-6 w-6 text-success" />}
                      {isDueSoon && <AlertCircle className="h-6 w-6 text-secondary" />}
                      {isPending && <Clock className="h-6 w-6 text-muted-foreground" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{vaccine.name}</h3>
                          <p className="text-sm text-muted-foreground">Due at: {vaccine.dueAge}</p>
                        </div>
                        {isCompleted && (
                          <Badge variant="default" className="bg-success text-success-foreground">
                            Completed
                          </Badge>
                        )}
                        {isDueSoon && (
                          <Badge variant="default" className="bg-secondary text-secondary-foreground">
                            Due Soon
                          </Badge>
                        )}
                        {isPending && (
                          <Badge variant="outline">Pending</Badge>
                        )}
                      </div>

                      {isCompleted && vaccine.date && (
                        <div className="text-sm text-muted-foreground mb-2">
                          Completed on: {vaccine.date}
                          {vaccine.cost && (
                            <span className="ml-3 text-xs">• Cost: ₹{vaccine.cost}</span>
                          )}
                        </div>
                      )}

                      {vaccine.notes && (
                        <div className="mt-2 p-3 rounded-lg bg-muted/50">
                          <p className="text-xs text-muted-foreground">{vaccine.notes}</p>
                        </div>
                      )}

                      {vaccine.nextDue && (
                        <div className="flex items-center gap-2 mt-3">
                          <div className={`p-3 rounded-lg ${isDueSoon ? "bg-secondary/10" : "bg-muted"} flex-1`}>
                            <p className="text-xs text-muted-foreground mb-1">Next Due Date</p>
                            <p className="font-semibold text-foreground">{vaccine.nextDue}</p>
                          </div>
                          {isDueSoon && (
                            <Button variant="default" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                              Schedule
                            </Button>
                          )}
                        </div>
                      )}

                      {isPending && (
                        <Button variant="outline" className="mt-3">
                          Mark as Completed
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info Card */}
        <Card className="mt-6 border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-2">Important Information (India-specific)</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2">🔴</span>
                    <span><strong>Rabies is MANDATORY</strong> by law in India. Annual boosters required (not 3-year like some countries).</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">🌧️</span>
                    <span><strong>Leptospirosis</strong> is critical during monsoon season (June-September) due to water contamination.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">💰</span>
                    <span>Annual booster costs: ₹1,200-2,000 (Rabies + DHPP + Leptospirosis)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">🔔</span>
                    <span>We'll send notifications 7 days before any vaccine is due.</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
