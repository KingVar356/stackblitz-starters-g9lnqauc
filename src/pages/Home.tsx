import { dogProfile, nutritionPlan, vaccinations, healthRecords } from "@/lib/mockData";
import Layout from "@/components/Layout";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, Apple, Syringe, TrendingUp, Calendar, Bell, Crown } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const upcomingVaccine = vaccinations.find(v => v.status === "due-soon");
  const todaysMeal = nutritionPlan.meals[0];
  const dailyCaloriesText = typeof nutritionPlan.dailyCalories === 'number' 
    ? `${nutritionPlan.dailyCalories} kcal` 
    : nutritionPlan.dailyCalories;

  return (
    <Layout>
      <div className="p-4 md:ml-64 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-foreground">Welcome back! 👋</h1>
            <Link to="/settings">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
            </Link>
          </div>
          <p className="text-muted-foreground">Here's what's happening with {dogProfile.name} today</p>
        </div>

        {/* Dog Profile Card */}
        <Card className="mb-6 overflow-hidden">
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-6">
            <div className="flex items-start gap-4">
              <img
                src={dogProfile.imageUrl}
                alt={dogProfile.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-card"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-bold text-foreground">{dogProfile.name}</h2>
                  <Badge variant="secondary">{dogProfile.age} years</Badge>
                </div>
                <p className="text-muted-foreground">{dogProfile.breed} • {dogProfile.gender}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 text-sm">
                    <Activity className="h-4 w-4 text-success" />
                    <span className="font-semibold text-success">{dogProfile.healthScore}%</span>
                    <span className="text-muted-foreground">Health Score</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Weight"
            value={`${dogProfile.weight}kg`}
            icon={TrendingUp}
            subtitle="Ideal range"
          />
          <StatCard
            title="Daily Calories"
            value={dailyCaloriesText}
            icon={Apple}
            subtitle="Recommended"
          />
          <StatCard
            title="Vaccines"
            value="5/6"
            icon={Syringe}
            subtitle="Up to date"
          />
          <StatCard
            title="Activities"
            value={healthRecords.filter(r => r.date === "2025-01-05").length}
            icon={Calendar}
            subtitle="Logged today"
          />
        </div>

        {/* Notifications & Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-secondary" />
                Important Reminders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingVaccine && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                  <Syringe className="h-5 w-5 text-secondary mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Vaccine Due Soon</p>
                    <p className="text-sm text-muted-foreground">{upcomingVaccine.name}</p>
                    <p className="text-xs text-secondary mt-1">Due: {upcomingVaccine.nextDue}</p>
                  </div>
                </div>
              )}
              {todaysMeal.logged ? (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-success/10 border border-success/20">
                  <Apple className="h-5 w-5 text-success mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Morning Meal Logged ✓</p>
                    <p className="text-sm text-muted-foreground">Great job staying on track!</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted border border-border">
                  <Apple className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Log Evening Meal</p>
                    <p className="text-sm text-muted-foreground">Don't forget dinner at 6:00 PM</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link to="/health">
                <Button variant="outline" className="w-full justify-start" size="lg">
                  <Activity className="h-5 w-5 mr-2" />
                  Log Health Activity
                  <Crown className="h-4 w-4 ml-auto text-premium" />
                </Button>
              </Link>
              <Link to="/nutrition">
                <Button variant="outline" className="w-full justify-start" size="lg">
                  <Apple className="h-5 w-5 mr-2" />
                  View Nutrition Plan
                </Button>
              </Link>
              <Link to="/vaccines">
                <Button variant="outline" className="w-full justify-start" size="lg">
                  <Syringe className="h-5 w-5 mr-2" />
                  Vaccine Timeline
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Upgrade to Premium CTA */}
        <Card className="bg-gradient-to-br from-premium/20 to-premium/5 border-premium/20">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="h-6 w-6 text-premium" />
                  <h3 className="text-xl font-bold text-foreground">Upgrade to Premium</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Unlock Health Tracker, Food Advisor, and cloud backup for just ₹499/year
                </p>
                <Button className="bg-premium text-premium-foreground hover:bg-premium/90">
                  Upgrade Now
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
