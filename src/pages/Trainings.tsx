import { trainingTips } from "@/lib/mockData";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function Training() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ["All", "Obedience", "Hygiene", "Exercise"];
  
  const filteredTips = selectedCategory && selectedCategory !== "All"
    ? trainingTips.filter(tip => tip.category === selectedCategory)
    : trainingTips;

  return (
    <Layout>
      <div className="p-4 md:ml-64 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Training & Care Tips</h1>
          <p className="text-muted-foreground">
            Daily tips to help you build a consistent care routine
          </p>
        </div>

        {/* Tip of the Day */}
        <Card className="mb-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-2xl">
                {trainingTips[0].icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="default" className="bg-primary text-primary-foreground">
                    Tip of the Day
                  </Badge>
                  <Badge variant="outline">{trainingTips[0].category}</Badge>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {trainingTips[0].title}
                </h3>
                <p className="text-muted-foreground">
                  {trainingTips[0].content}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category === "All" ? null : category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                (category === "All" && !selectedCategory) || category === selectedCategory
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {filteredTips.map((tip) => (
            <Card key={tip.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{tip.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge 
                        variant="outline" 
                        className={
                          tip.category === "Obedience"
                            ? "border-primary text-primary"
                            : tip.category === "Hygiene"
                            ? "border-success text-success"
                            : "border-secondary text-secondary"
                        }
                      >
                        {tip.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{tip.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Progress Tracker */}
        <Card className="border-success/20 bg-success/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              Your Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Tips Read This Week</span>
                  <span className="text-sm font-bold text-success">5 of 7</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-success rounded-full" style={{ width: "71%" }} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="text-center p-3 rounded-lg bg-muted">
                  <p className="text-2xl font-bold text-foreground">21</p>
                  <p className="text-xs text-muted-foreground">Total Tips Read</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-success/10">
                  <p className="text-2xl font-bold text-success">7</p>
                  <p className="text-xs text-muted-foreground">Day Streak</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-muted">
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-xs text-muted-foreground">Favorites</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
