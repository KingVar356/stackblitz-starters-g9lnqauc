import { dogProfile, nutritionPlan, foodBrands } from "@/lib/mockData";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Apple, Flame, TrendingUp, Star, Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";

export default function Nutrition() {
  return (
    <Layout>
      <div className="p-4 md:ml-64 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Nutrition Planner</h1>
          <p className="text-muted-foreground">
            Personalized nutrition plan for {dogProfile.name} based on breed and age
          </p>
        </div>

        {/* Daily Requirements */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-secondary" />
              Daily Nutritional Requirements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center p-4 rounded-lg bg-primary/10">
                <p className="text-sm text-muted-foreground mb-1">Calories</p>
                <p className="text-2xl font-bold text-primary">{nutritionPlan.dailyCalories}</p>
                <p className="text-xs text-muted-foreground">kcal/day</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-success/10">
                <p className="text-sm text-muted-foreground mb-1">Protein</p>
                <p className="text-2xl font-bold text-success">{nutritionPlan.protein}g</p>
                <p className="text-xs text-muted-foreground">per day</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/10">
                <p className="text-sm text-muted-foreground mb-1">Fat</p>
                <p className="text-2xl font-bold text-secondary">{nutritionPlan.fat}g</p>
                <p className="text-xs text-muted-foreground">per day</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Carbs</p>
                <p className="text-2xl font-bold text-foreground">{nutritionPlan.carbs}g</p>
                <p className="text-xs text-muted-foreground">per day</p>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-accent border border-border">
              <p className="text-sm text-muted-foreground">
                <strong>Based on:</strong> {dogProfile.breed}, {dogProfile.age} years old, {dogProfile.weight}kg
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                <strong>Activity level:</strong> Moderate (1-2 hours daily exercise)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Meal Schedule */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Apple className="h-5 w-5 text-success" />
                Today's Meal Schedule
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {nutritionPlan.meals.map((meal, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Apple className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{meal.time}</p>
                    <p className="text-sm text-muted-foreground">Portion: {meal.portion}</p>
                  </div>
                </div>
                {meal.logged ? (
                  <Badge variant="default" className="bg-success text-success-foreground">
                    Logged ✓
                  </Badge>
                ) : (
                  <Button variant="outline" size="sm">
                    Log Meal
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recommended Food Brands */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground">Recommended Food Brands</h2>
            <Link to="/food-advisor">
              <Button variant="outline">
                Compare Brands
                <LinkIcon className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {foodBrands.map((brand) => (
              <Card key={brand.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{brand.name}</CardTitle>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-medium">{brand.rating}</span>
                        </div>
                        <Badge variant="outline">Vet: {brand.vetRating}/10</Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-secondary font-semibold">{brand.price}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="text-center p-2 rounded bg-muted">
                        <p className="text-xs text-muted-foreground">Protein</p>
                        <p className="font-bold text-success">{brand.protein}</p>
                      </div>
                      <div className="text-center p-2 rounded bg-muted">
                        <p className="text-xs text-muted-foreground">Fat</p>
                        <p className="font-bold text-secondary">{brand.fat}</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs font-semibold text-success mb-1">Pros:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {brand.pros.slice(0, 2).map((pro, i) => (
                          <li key={i}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <p className="text-xs font-semibold text-destructive mb-1">Cons:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {brand.cons.slice(0, 2).map((con, i) => (
                          <li key={i}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
