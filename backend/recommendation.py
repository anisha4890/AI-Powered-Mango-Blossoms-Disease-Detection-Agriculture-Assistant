# ======================================
# Recommendation Engine
# ======================================

recommendation_dict = {

    "Blossom_blight": {

        "Low": """
Disease: Blossom Blight

Disease has just started.

• Spray Copper Oxychloride (3 g/L)
OR
• Carbendazim (1 g/L)

Repeat spray after 10–14 days.

Remove infected flowers.

Avoid overhead irrigation.
""",

        "Medium": """
Disease: Blossom Blight

Disease is spreading.

Start fungicide spray immediately.

Remove infected flowers.

Improve air circulation.

Monitor orchard every week.
""",

        "High": """
Disease: Blossom Blight

Disease is severe.

Remove infected flowers immediately.

Spray recommended fungicide.

Follow a proper fungicide schedule.

Consult an agriculture expert if disease continues.
"""
    },

    "Powdery_mildew": {

        "Low": """
Disease: Powdery Mildew

Early infection detected.

Spray Wettable Sulphur (2 g/L).

Improve air circulation.

Avoid excessive nitrogen fertilizer.
""",

        "Medium": """
Disease: Powdery Mildew

Disease is spreading.

Spray Hexaconazole (1 ml/L).

Remove infected plant parts.

Repeat spray after 10 days.
""",

        "High": """
Disease: Powdery Mildew

Severe infection detected.

Immediate fungicide application required.

Remove heavily infected flowers.

Monitor disease regularly.
"""
    },

    "Healthy": {

        "Low": """
Healthy Plant

No disease detected.

Continue normal irrigation.

Maintain balanced fertilization.

Monitor plants regularly.
"""
    }

}


def get_recommendation(

    disease,

    severity

):

    if disease not in recommendation_dict:

        return "No recommendation available."

    return recommendation_dict[disease].get(

        severity,

        recommendation_dict[disease]["Low"]

    )