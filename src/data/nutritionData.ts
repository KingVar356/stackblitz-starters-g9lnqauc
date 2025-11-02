export const nutritionData = {
  metadata: {
    version: "1.0",
    last_updated: "2025-11-02",
    source: "AAFCO 2023-2025, FEDIAF 2025, WSAVA Guidelines, MSD Vet Manual, PetMD",
    description: "Daily nutrient requirements for dogs by weight, life stage, and activity level"
  },
  nutrition_requirements: [
    {
      id: "nutr_001",
      weight_kg: 2,
      life_stage: "puppy",
      activity_level: "high",
      protein_percent: 28,
      fat_percent: 16,
      fiber_percent: 3.5,
      kcal_per_day: 240,
      kibble_grams_per_day: 65,
      feeding_frequency: "4 meals/day",
      notes: "Toy breed puppy; high energy; frequent meals prevent hypoglycemia; AAFCO minimum 22.5% protein for growth"
    },
    {
      id: "nutr_002",
      weight_kg: 5,
      life_stage: "puppy",
      activity_level: "high",
      protein_percent: 26,
      fat_percent: 15,
      fiber_percent: 3,
      kcal_per_day: 440,
      kibble_grams_per_day: 120,
      feeding_frequency: "3-4 meals/day",
      notes: "Small breed puppy; prone to hypoglycemia; maintain strict schedule"
    },
    {
      id: "nutr_003",
      weight_kg: 10,
      life_stage: "puppy",
      activity_level: "high",
      protein_percent: 25,
      fat_percent: 14,
      fiber_percent: 3.5,
      kcal_per_day: 750,
      kibble_grams_per_day: 210,
      feeding_frequency: "3 meals/day",
      notes: "Medium breed puppy (early growth <14 weeks); FEDIAF minimum 21% DM protein"
    },
    {
      id: "nutr_006",
      weight_kg: 15,
      life_stage: "adult",
      activity_level: "moderate",
      protein_percent: 22,
      fat_percent: 12,
      fiber_percent: 4,
      kcal_per_day: 700,
      kibble_grams_per_day: 210,
      feeding_frequency: "2 meals/day",
      notes: "Medium breed normal activity; AAFCO 45g protein per 1000kcal ME"
    },
    {
      id: "nutr_007",
      weight_kg: 15,
      life_stage: "adult",
      activity_level: "high",
      protein_percent: 26,
      fat_percent: 14,
      fiber_percent: 3.5,
      kcal_per_day: 850,
      kibble_grams_per_day: 250,
      feeding_frequency: "2 meals/day",
      notes: "Medium breed high energy (working/sports dogs); higher protein supports muscle recovery"
    },
    {
      id: "nutr_009",
      weight_kg: 25,
      life_stage: "adult",
      activity_level: "moderate",
      protein_percent: 22,
      fat_percent: 12,
      fiber_percent: 4,
      kcal_per_day: 950,
      kibble_grams_per_day: 280,
      feeding_frequency: "2 meals/day",
      notes: "Large breed normal activity; careful Ca:P ratio for bone health"
    },
    {
      id: "nutr_010",
      weight_kg: 30,
      life_stage: "adult",
      activity_level: "moderate",
      protein_percent: 22,
      fat_percent: 12,
      fiber_percent: 4,
      kcal_per_day: 1050,
      kibble_grams_per_day: 310,
      feeding_frequency: "2 meals/day",
      notes: "Large breed; glucosamine/chondroitin recommended"
    },
    {
      id: "nutr_011",
      weight_kg: 30,
      life_stage: "senior",
      activity_level: "low",
      protein_percent: 20,
      fat_percent: 10,
      fiber_percent: 5,
      kcal_per_day: 800,
      kibble_grams_per_day: 240,
      feeding_frequency: "2-3 meals/day",
      notes: "Large breed senior (7+ years); joint support (glucosamine, omega-3)"
    }
  ],
  breed_size_guidelines: {
    toy_small_2_5kg: {
      calorie_multiplier: 40,
      protein_range: "22-28%",
      feeding_tips: "Risk of hypoglycemia; frequent small meals; high energy-density kibble",
      breeds: "Pug, Chihuahua, Toy Poodle, Pomeranian, Maltese"
    },
    medium_10_25kg: {
      calorie_multiplier: 30,
      protein_range: "20-24%",
      feeding_tips: "Balanced nutrition; portion control essential; obesity prevention critical",
      breeds: "Labrador, Golden Retriever, Boxer, Beagle, German Shepherd"
    },
    large_25_40kg: {
      calorie_multiplier: 25,
      protein_range: "20-22%",
      feeding_tips: "Large breed formula; lower calcium-phosphorus; joint support",
      breeds: "German Shepherd, Great Dane, Saint Bernard, Doberman, Rottweiler"
    }
  }
};

export const getNutritionForDog = (weight: number, lifeStage: string, activityLevel: string) => {
  return nutritionData.nutrition_requirements.find(
    req => req.weight_kg === weight && 
           req.life_stage === lifeStage && 
           req.activity_level === activityLevel
  ) || nutritionData.nutrition_requirements.find(
    req => Math.abs(req.weight_kg - weight) <= 5 && 
           req.life_stage === lifeStage
  );
};
