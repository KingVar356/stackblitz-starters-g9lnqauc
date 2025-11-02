export const toxicFoods = [
  {
    id: "toxic_001",
    food_name: "Chocolate",
    toxic_compound: "Theobromine, Caffeine",
    severity_level: "severe",
    lethal_potential: true,
    symptoms: "Heart palpitations, tremors, seizures, potential death",
    onset_hours: "6-12 hours",
    safe_dose_if_any: "NONE - all chocolate toxic",
    safe_alternatives: "Carob treats, peanut butter (xylitol-free), banana, apple",
    treatment: "Induce vomiting within 2 hours; activated charcoal; IV fluids",
    notes: "Dark chocolate most toxic. Baking chocolate extremely dangerous."
  },
  {
    id: "toxic_002",
    food_name: "Grapes & Raisins",
    toxic_compound: "Tartaric acid (mechanism unknown)",
    severity_level: "fatal",
    lethal_potential: true,
    symptoms: "Vomiting, diarrhea, lethargy, rapid kidney failure, death",
    onset_hours: "24-72 hours",
    safe_dose_if_any: "ABSOLUTELY NONE - even 1-2 grapes risky",
    safe_alternatives: "Blueberries, watermelon, apple, strawberries",
    treatment: "Immediate vet visit; IV fluid therapy; kidney monitoring",
    notes: "Even one grape can be fatal; severity unpredictable"
  },
  {
    id: "toxic_003",
    food_name: "Xylitol (Artificial Sweetener)",
    toxic_compound: "Xylitol - causes rapid insulin release",
    severity_level: "fatal",
    lethal_potential: true,
    symptoms: "Hypoglycemia, seizures, vomiting, liver failure, death",
    onset_hours: "15-30 minutes",
    safe_dose_if_any: "ABSOLUTELY NONE - single teaspoon lethal",
    safe_alternatives: "Regular peanut butter (verify NO xylitol), honey",
    treatment: "EMERGENCY: Immediate vet; IV dextrose; liver support",
    notes: "Check ALL sugar-free foods, gum, candy, peanut butter. FASTEST ACTING TOXIN."
  },
  {
    id: "toxic_004",
    food_name: "Onions & Garlic",
    toxic_compound: "Allium compounds - damage red blood cells",
    severity_level: "moderate_to_severe",
    lethal_potential: false,
    symptoms: "Hemolytic anemia, vomiting, weakness, pale gums",
    onset_hours: "24-72 hours",
    safe_dose_if_any: "NONE - all forms toxic (raw, cooked, powder)",
    safe_alternatives: "Carrots, pumpkin, sweet potato, green beans",
    treatment: "Blood transfusion if severe; supportive IV care",
    notes: "Garlic 5-10x stronger than onion. Cooked doesn't reduce toxicity."
  },
  {
    id: "toxic_005",
    food_name: "Macadamia Nuts",
    toxic_compound: "Unknown toxic component",
    severity_level: "moderate",
    lethal_potential: false,
    symptoms: "Muscle weakness, paralysis of hind legs, vomiting, tremors",
    onset_hours: "2-4 hours",
    safe_dose_if_any: "NONE",
    safe_alternatives: "Carrot sticks, green beans, watermelon",
    treatment: "Supportive care; pain management; usually resolves in 24-48h",
    notes: "Toxin mechanism unknown; may be neurological"
  },
  {
    id: "toxic_006",
    food_name: "Avocado",
    toxic_compound: "Persin",
    severity_level: "moderate",
    lethal_potential: false,
    symptoms: "Vomiting, diarrhea, pancreatitis, respiratory distress",
    onset_hours: "24-48 hours",
    safe_dose_if_any: "NONE - all parts toxic (fruit, seed, leaves)",
    safe_alternatives: "Cooked chicken, carrots, green beans, pumpkin",
    treatment: "Anti-nausea meds; supportive care; monitor pancreatic enzymes",
    notes: "Seed is MOST toxic; guacamole contains multiple toxins (onion, garlic)"
  },
  {
    id: "toxic_007",
    food_name: "Alcohol (Ethanol)",
    toxic_compound: "Ethanol - dogs 2-3x more sensitive",
    severity_level: "severe",
    lethal_potential: true,
    symptoms: "Intoxication, vomiting, coordination loss, seizures, death",
    onset_hours: "30-60 minutes",
    safe_dose_if_any: "ABSOLUTELY NONE",
    safe_alternatives: "Water, unsweetened broth",
    treatment: "Activated charcoal; IV fluids; respiratory support",
    notes: "Includes ALL alcoholic beverages and fermented foods (bread dough)"
  },
  {
    id: "toxic_008",
    food_name: "Corn on the Cob",
    toxic_compound: "Physical hazard (choking/blockage)",
    severity_level: "severe",
    lethal_potential: true,
    symptoms: "Choking, intestinal blockage, vomiting, abdominal pain",
    onset_hours: "hours to days",
    safe_dose_if_any: "NONE - physical hazard",
    safe_alternatives: "Corn kernels (without cob), carrots, green beans",
    treatment: "Emergency surgery if blockage; X-rays",
    notes: "Cob is choking/blockage hazard. Kernels alone are safe. Surgery cost ₹10,000-30,000+"
  }
];

export const safeFoods = {
  safe_fruits: ["apple (no seeds)", "banana", "blueberry", "watermelon (no seeds)", "strawberry"],
  safe_vegetables: ["carrot", "green beans", "broccoli (small amount)", "sweet potato (cooked)"],
  safe_proteins: ["chicken (cooked)", "turkey (cooked)", "beef (cooked)", "fish (cooked, no bones)", "eggs (cooked)"],
  safe_grains: ["brown rice", "white rice", "oats", "barley"]
};
