# ==========================================
# AgriMitra AI Knowledge Base
# ==========================================

knowledge_base = {

    "Blossom_blight": {

        "disease": "Blossom Blight",

        "cause":
        "Blossom blight is caused by fungal infection during the flowering stage. High humidity, rainfall and poor air circulation increase disease spread.",

        "symptoms": """
• Dry flowers
• Flower drop
• Black or brown spots on blossoms
• Poor fruit setting
""",

        "treatment": """
• Spray Copper Oxychloride (3 g/L)
OR
• Carbendazim (1 g/L)

Repeat after 10–14 days if needed.
""",

        "organic": """
Neem oil may help as a preventive spray but is less effective than fungicides for severe infection.
""",

        "prevention": """
• Remove infected flowers.
• Maintain orchard sanitation.
• Improve air circulation.
• Avoid overcrowding.
""",

        "weather": """
Avoid spraying during rainfall.
Spray in the early morning or evening.
""",

        "irrigation": """
Avoid overhead irrigation during flowering because moisture increases fungal growth.
""",

        "fertilizer": """
Apply balanced NPK fertilizer.
Avoid excessive nitrogen.
""",

        "harvest": """
Follow the waiting period mentioned on the fungicide label before harvesting.
"""
    },

    "Powdery_mildew": {

        "disease": "Powdery Mildew",

        "cause":
        "Powdery mildew develops under cool and humid conditions because of fungal infection.",

        "symptoms": """
• White powder on flowers
• Curling leaves
• Flower drying
""",

        "treatment": """
• Spray Wettable Sulphur (2 g/L)
OR
• Hexaconazole (1 ml/L)
""",

        "organic": """
Neem oil may reduce fungal growth during early infection.
""",

        "prevention": """
• Maintain airflow.
• Remove infected parts.
• Avoid excess nitrogen.
""",

        "weather": """
Avoid spraying during rainfall.
""",

        "irrigation": """
Avoid excessive moisture around plants.
""",

        "fertilizer": """
Balanced fertilizer is recommended.
""",

        "harvest": """
Harvest only after the recommended fungicide waiting period.
"""
    },

    "Healthy": {

        "disease": "Healthy",

        "cause":
        "No disease detected.",

        "symptoms": """
Healthy flowers.
Good flowering.
""",

        "treatment":
        "No treatment required.",

        "organic":
        "Continue organic compost.",

        "prevention":
        "Regular monitoring is sufficient.",

        "weather":
        "Normal care is enough.",

        "irrigation":
        "Normal irrigation schedule.",

        "fertilizer":
        "Balanced nutrition.",

        "harvest":
        "Normal harvesting schedule."
    }

}


# ==========================================
# Retrieve Knowledge
# ==========================================

def retrieve_knowledge(disease):

    # Normalize disease name
    disease = disease.strip()

    mapping = {
        "Blossom Blight": "Blossom_blight",
        "Powdery Mildew": "Powdery_mildew",
        "Healthy": "Healthy"
    }

    disease = mapping.get(disease, disease)

    return knowledge_base.get(disease, knowledge_base["Healthy"])