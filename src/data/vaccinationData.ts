export const vaccinationSchedule = {
  metadata: {
    version: "1.0",
    last_updated: "2025-11-02",
    region: "India",
    source: "WSAVA 2016 Guidelines, Virbac India 2025, PetMD"
  },
  puppy_schedule: [
    {
      id: "vac_001",
      age_weeks: 6,
      age_readable: "6 weeks",
      vaccine_name: "DHP (1st dose)",
      disease_covered: "Distemper, Hepatitis, Parvovirus",
      core_or_optional: "core",
      cost_inr_estimate: 600,
      india_legality: "mandatory",
      pre_vaccination_care: "Deworming strongly recommended",
      notes: "First vaccine; builds initial immunity"
    },
    {
      id: "vac_002",
      age_weeks: 8,
      age_readable: "8 weeks",
      vaccine_name: "DHPPiL (2nd dose)",
      disease_covered: "Distemper, Hepatitis, Parvovirus, Parainfluenza, Leptospirosis",
      core_or_optional: "core",
      cost_inr_estimate: 700,
      india_legality: "mandatory",
      pre_vaccination_care: "Continue deworming every 2 weeks",
      notes: "Adds Leptospirosis component; immunity building phase"
    },
    {
      id: "vac_003",
      age_weeks: 10,
      age_readable: "10 weeks",
      vaccine_name: "DHPP (3rd dose)",
      disease_covered: "DHP + Parainfluenza",
      core_or_optional: "core",
      cost_inr_estimate: 800,
      india_legality: "mandatory (DHPP)",
      pre_vaccination_care: "Deworming if not completed",
      notes: "Third dose ensures strong immunity"
    },
    {
      id: "vac_004",
      age_weeks: 12,
      age_readable: "12 weeks (3 months)",
      vaccine_name: "DHPP + Rabies (1st - MANDATORY)",
      disease_covered: "DHP + Parainfluenza, Rabies",
      core_or_optional: "core (both)",
      cost_inr_estimate: 800,
      india_legality: "MANDATORY in India (rabies)",
      pre_vaccination_care: "None; rabies is critical legal requirement",
      notes: "FIRST RABIES SHOT - Mandatory by Indian law; annual in India"
    },
    {
      id: "vac_006",
      age_weeks: 16,
      age_readable: "16 weeks (4 months)",
      vaccine_name: "DHPP final booster",
      disease_covered: "DHP + Parainfluenza",
      core_or_optional: "core",
      cost_inr_estimate: 700,
      india_legality: "mandatory",
      pre_vaccination_care: "None",
      notes: "Final puppy core vaccine; move to adult schedule after"
    },
    {
      id: "vac_008",
      age_weeks: 52,
      age_readable: "12 months (1 year)",
      vaccine_name: "Rabies + DHPP annual",
      disease_covered: "Rabies + DHP + Parainfluenza",
      core_or_optional: "core",
      cost_inr_estimate: 1200,
      india_legality: "mandatory (Rabies annually)",
      pre_vaccination_care: "Annual health check recommended",
      notes: "CRITICAL: Rabies is ANNUAL in India (not 3-year)"
    }
  ],
  adult_schedule: [
    {
      id: "vac_adult_001",
      age_group: "1-7 years",
      vaccine_name: "Rabies booster",
      disease_covered: "Rabies",
      core_or_optional: "core",
      frequency: "ANNUAL in India (mandatory)",
      cost_inr_estimate: 500,
      india_legality: "mandatory in India",
      notes: "CRITICAL: Rabies is annual in India due to disease prevalence"
    },
    {
      id: "vac_adult_002",
      age_group: "1-7 years",
      vaccine_name: "DHPP annual booster",
      disease_covered: "Distemper, Hepatitis, Parvovirus, Parainfluenza",
      core_or_optional: "core",
      frequency: "annual or every 3 years",
      cost_inr_estimate: 700,
      india_legality: "recommended",
      notes: "Core vaccines can be given every 3 years after initial 12-month booster"
    },
    {
      id: "vac_adult_003",
      age_group: "1-7 years",
      vaccine_name: "Leptospirosis booster",
      disease_covered: "Leptospirosis (bacteria)",
      core_or_optional: "core",
      frequency: "annual (critical in monsoon)",
      cost_inr_estimate: 400,
      india_legality: "mandatory in monsoon regions",
      notes: "CRITICAL in India during monsoon; can be fatal"
    }
  ],
  india_specific_notes: {
    rabies_law: "Rabies vaccination is MANDATORY by law in India. Most states require annual boosters.",
    leptospirosis_monsoon: "Critical during monsoon (June-September) when water contamination is high.",
    typical_costs_india_2025: {
      first_vaccination_series: "₹1,500-2,500 (3-4 vaccines)",
      rabies_per_shot: "₹400-800",
      annual_adult_boosters: "₹1,200-2,000 (Rabies + DHPP + Leptospirosis)"
    }
  }
};
