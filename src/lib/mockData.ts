import { nutritionData } from "@/data/nutritionData";
import { vaccinationSchedule } from "@/data/vaccinationData";

export const dogProfile = {
  id: "1",
  name: "Max",
  breed: "Labrador Retriever",
  age: 3,
  weight: 30,
  imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
  gender: "Male",
  birthDate: "2021-06-15",
  healthScore: 94,
};

// Get nutrition data for Max (30kg, adult, moderate activity)
const maxNutrition = nutritionData.nutrition_requirements.find(
  req => req.weight_kg === 30 && req.life_stage === "adult" && req.activity_level === "moderate"
);

export const nutritionPlan = {
  dailyCalories: maxNutrition?.kcal_per_day || 1050,
  protein: Math.round(((maxNutrition?.protein_percent || 22) * (maxNutrition?.kibble_grams_per_day || 310)) / 100),
  fat: Math.round(((maxNutrition?.fat_percent || 12) * (maxNutrition?.kibble_grams_per_day || 310)) / 100),
  carbs: Math.round((maxNutrition?.kibble_grams_per_day || 310) - (((maxNutrition?.protein_percent || 22) + (maxNutrition?.fat_percent || 12)) * (maxNutrition?.kibble_grams_per_day || 310)) / 100),
  meals: [
    { time: "08:00 AM", portion: `${Math.round((maxNutrition?.kibble_grams_per_day || 310) / 2)}g`, logged: true },
    { time: "06:00 PM", portion: `${Math.round((maxNutrition?.kibble_grams_per_day || 310) / 2)}g`, logged: false },
  ],
};

import { foodBrands as foodBrandsData } from "@/data/foodBrands";

export const foodBrands = foodBrandsData.map(brand => ({
  id: brand.id,
  name: brand.brand_name,
  rating: brand.rating_out_of_5,
  price: `₹${Math.round(brand.price_per_kg_inr * 10)}-${Math.round(brand.price_per_kg_inr * 12)} (10kg bag)`,
  protein: `${brand.protein_percent}%`,
  fat: `${brand.fat_percent}%`,
  pros: [brand.major_pro_1, brand.major_pro_2].filter(Boolean),
  cons: [brand.major_con_1, brand.major_con_2].filter(Boolean),
  vetRating: brand.rating_out_of_5 * 2,
  grainFree: brand.grain_free,
  bestFor: brand.best_for,
  availability: brand.availability_india,
}));

export const vaccinations = [
  {
    id: "1",
    name: vaccinationSchedule.puppy_schedule[0].vaccine_name,
    dueAge: vaccinationSchedule.puppy_schedule[0].age_readable,
    status: "completed",
    date: "2021-08-01",
    nextDue: null,
    cost: vaccinationSchedule.puppy_schedule[0].cost_inr_estimate,
    notes: vaccinationSchedule.puppy_schedule[0].notes,
  },
  {
    id: "2",
    name: vaccinationSchedule.puppy_schedule[1].vaccine_name,
    dueAge: vaccinationSchedule.puppy_schedule[1].age_readable,
    status: "completed",
    date: "2021-09-15",
    nextDue: null,
    cost: vaccinationSchedule.puppy_schedule[1].cost_inr_estimate,
    notes: vaccinationSchedule.puppy_schedule[1].notes,
  },
  {
    id: "3",
    name: vaccinationSchedule.puppy_schedule[3].vaccine_name,
    dueAge: vaccinationSchedule.puppy_schedule[3].age_readable,
    status: "completed",
    date: "2021-10-20",
    nextDue: null,
    cost: vaccinationSchedule.puppy_schedule[3].cost_inr_estimate,
    notes: vaccinationSchedule.puppy_schedule[3].notes,
  },
  {
    id: "4",
    name: vaccinationSchedule.adult_schedule[1].vaccine_name,
    dueAge: "1 year",
    status: "completed",
    date: "2024-10-15",
    nextDue: "2025-10-15",
    cost: vaccinationSchedule.adult_schedule[1].cost_inr_estimate,
    notes: vaccinationSchedule.adult_schedule[1].notes,
  },
  {
    id: "5",
    name: vaccinationSchedule.adult_schedule[0].vaccine_name,
    dueAge: "1 year",
    status: "due-soon",
    date: "2024-10-20",
    nextDue: "2025-02-20",
    cost: vaccinationSchedule.adult_schedule[0].cost_inr_estimate,
    notes: vaccinationSchedule.adult_schedule[0].notes,
  },
  {
    id: "6",
    name: vaccinationSchedule.adult_schedule[2].vaccine_name,
    dueAge: "Annual",
    status: "completed",
    date: "2024-11-01",
    nextDue: "2025-11-01",
    cost: vaccinationSchedule.adult_schedule[2].cost_inr_estimate,
    notes: vaccinationSchedule.adult_schedule[2].notes,
  },
];

export const healthRecords = [
  {
    id: "1",
    date: "2025-01-05",
    type: "meal",
    description: "Morning meal - 200g Royal Canin",
    weight: 32,
  },
  {
    id: "2",
    date: "2025-01-05",
    type: "walk",
    description: "Evening walk - 45 minutes",
    duration: 45,
  },
  {
    id: "3",
    date: "2025-01-04",
    type: "vet-visit",
    description: "Routine checkup - All clear",
    notes: "Healthy weight, good condition",
  },
  {
    id: "4",
    date: "2025-01-03",
    type: "symptom",
    description: "Slight cough observed",
    severity: "low",
  },
];

export const trainingTips = [
  {
    id: "1",
    category: "Obedience",
    title: "Positive Reinforcement Works Best",
    content: "Always reward good behavior immediately with treats or praise. Dogs learn faster with positive reinforcement than punishment.",
    icon: "🎯",
  },
  {
    id: "2",
    category: "Hygiene",
    title: "Regular Dental Care",
    content: "Brush your dog's teeth 2-3 times per week to prevent dental disease. Use dog-specific toothpaste and start slowly to build tolerance.",
    icon: "🦷",
  },
  {
    id: "3",
    category: "Exercise",
    title: "Mental Stimulation Matters",
    content: "Labradors need both physical and mental exercise. Try puzzle toys, hide-and-seek games, and training sessions to keep them engaged.",
    icon: "🧠",
  },
  {
    id: "4",
    category: "Obedience",
    title: "Consistency is Key",
    content: "Use the same commands and hand signals every time. Make sure all family members follow the same training rules.",
    icon: "🔄",
  },
  {
    id: "5",
    category: "Hygiene",
    title: "Paw Care Routine",
    content: "Check paws weekly for cuts, cracks, or debris. Trim nails monthly and apply paw balm in extreme weather.",
    icon: "🐾",
  },
  {
    id: "6",
    category: "Exercise",
    title: "Daily Activity Goals",
    content: "Large breeds like Labradors need 1-2 hours of exercise daily. Split into morning and evening sessions for best results.",
    icon: "⚡",
  },
  {
    id: "7",
    category: "Obedience",
    title: "Socialization Windows",
    content: "Expose puppies to different people, dogs, and environments before 16 weeks. This critical period shapes lifelong behavior.",
    icon: "👥",
  },
];
