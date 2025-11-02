import { foodBrands } from "@/lib/mockData";
import { toxicFoods } from "@/data/toxicFoods";
import Layout from "@/components/Layout";
import PremiumBadge from "@/components/PremiumBadge";
import ToxicFoodAlert from "@/components/ToxicFoodAlert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, CheckCircle2, XCircle, Crown } from "lucide-react";
import { useState } from "react";

export default function FoodAdvisor() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([foodBrands[0].id, foodBrands[1].id]);

  const toggleBrandSelection = (brandId: string) => {
    if (selectedBrands.includes(brandId)) {
      if (selectedBrands.length > 1) {
        setSelectedBrands(selectedBrands.filter(id => id !== brandId));
      }
    } else {
      if (selectedBrands.length < 2) {
        setSelectedBrands([...selectedBrands, brandId]);
      } else {
        setSelectedBrands([selectedBrands[1], brandId]);
      }
    }
  };

  const comparedBrands = foodBrands.filter(brand => selectedBrands.includes(brand.id));

  return (
    <Layout>
      <div className="p-4 md:ml-64 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-foreground">Food Advisor</h1>
            <PremiumBadge />
          </div>
          <p className="text-muted-foreground">
            Compare food brands side-by-side to make the best choice for your dog
          </p>
        </div>

        {/* Brand Selector */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Select Brands to Compare (Choose 2)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-3">
              {foodBrands.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => toggleBrandSelection(brand.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedBrands.includes(brand.id)
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                   <span className="font-semibold text-foreground">{brand.name}</span>
                    {selectedBrands.includes(brand.id) && (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm">{brand.rating}</span>
                    {brand.grainFree && (
                      <Badge variant="outline" className="text-xs">Grain-Free</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{brand.bestFor}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Comparison Table */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {comparedBrands.map((brand) => (
            <Card key={brand.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-br from-primary/10 to-primary/5">
                <CardTitle className="text-xl">{brand.name}</CardTitle>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold">{brand.rating}</span>
                  </div>
                  <Badge variant="outline">Vet: {brand.vetRating}/10</Badge>
                  {brand.grainFree && (
                    <Badge variant="secondary">Grain-Free</Badge>
                  )}
                </div>
                <p className="text-lg font-bold text-secondary mt-2">{brand.price}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Availability: {brand.availability}
                </p>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {/* Nutrition */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Nutritional Content</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-success/10 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Protein</p>
                      <p className="text-xl font-bold text-success">{brand.protein}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/10 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Fat</p>
                      <p className="text-xl font-bold text-secondary">{brand.fat}</p>
                    </div>
                  </div>
                </div>

                {/* Pros */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    Pros
                  </h3>
                  <ul className="space-y-2">
                    {brand.pros.map((pro, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-success mt-1">✓</span>
                        <span className="text-muted-foreground">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Best For */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Best For</h3>
                  <p className="text-sm text-muted-foreground">{brand.bestFor}</p>
                </div>

                {/* Cons */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-destructive" />
                    Cons
                  </h3>
                  <ul className="space-y-2">
                    {brand.cons.map((con, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-destructive mt-1">✗</span>
                        <span className="text-muted-foreground">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Vet Rating Bar */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Veterinarian Rating</h3>
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-success rounded-full transition-all"
                      style={{ width: `${brand.vetRating * 10}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {brand.vetRating}/10 - {brand.vetRating >= 9 ? "Excellent" : brand.vetRating >= 7.5 ? "Good" : "Fair"}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Premium Upsell */}
        <Card className="bg-gradient-to-br from-premium/20 to-premium/5 border-premium/20 mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-premium/20 flex items-center justify-center">
                <Crown className="h-6 w-6 text-premium" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground mb-2">
                  Get More Detailed Comparisons
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Unlock ingredient analysis, recall history, and personalized recommendations for your dog's specific needs
                </p>
                <Button className="bg-premium text-premium-foreground hover:bg-premium/90">
                  Upgrade to Premium - ₹499/year
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Toxic Foods Warning */}
        <ToxicFoodAlert foods={toxicFoods} />
      </div>
    </Layout>
  );
}
