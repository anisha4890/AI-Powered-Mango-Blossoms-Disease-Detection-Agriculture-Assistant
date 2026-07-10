# ======================================
# Disease Severity Calculation
# ======================================

def calculate_severity(percentage):

    if percentage <= 10:

        return "Low"

    elif percentage <= 30:

        return "Medium"

    else:

        return "High"