"""
Priority Prediction Module
Uses keyword analysis and skill demand to predict urgency
"""

CRITICAL_KEYWORDS = [
    "emergency", "urgent", "critical", "flood", "earthquake", "fire",
    "disaster", "rescue", "medical emergency", "crisis", "evacuation",
    "pandemic", "outbreak", "casualty", "death", "injury"
]

HIGH_KEYWORDS = [
    "immediate", "asap", "important", "health", "medical", "blood",
    "donation", "relief", "shelter", "food distribution"
]

MEDIUM_KEYWORDS = [
    "training", "workshop", "camp", "community", "teach", "education",
    "awareness", "survey", "assessment"
]

HIGH_DEMAND_SKILLS = ["medical", "first-aid", "logistics", "driving"]


def predict_priority(title: str, description: str, required_skills: list):
    """
    Predict urgency level based on text analysis and skill requirements.
    Returns urgency level and confidence score.
    """
    text = f"{title} {description}".lower()
    
    # Check for critical keywords
    critical_matches = [kw for kw in CRITICAL_KEYWORDS if kw in text]
    high_matches = [kw for kw in HIGH_KEYWORDS if kw in text]
    medium_matches = [kw for kw in MEDIUM_KEYWORDS if kw in text]

    # Skill demand factor
    high_demand_count = sum(1 for s in required_skills if s.lower() in HIGH_DEMAND_SKILLS)
    
    # Calculate score
    score = 0.0
    score += len(critical_matches) * 3.0
    score += len(high_matches) * 2.0
    score += len(medium_matches) * 1.0
    score += high_demand_count * 1.5

    # Determine urgency
    if score >= 6.0 or len(critical_matches) >= 1:
        urgency = "critical"
        confidence = min(0.95, 0.7 + score * 0.03)
    elif score >= 3.5 or len(high_matches) >= 2:
        urgency = "high"
        confidence = min(0.90, 0.6 + score * 0.04)
    elif score >= 1.5:
        urgency = "medium"
        confidence = min(0.85, 0.5 + score * 0.05)
    else:
        urgency = "low"
        confidence = 0.6

    return {
        "predictedUrgency": urgency,
        "confidence": round(confidence, 2),
        "score": round(score, 2),
        "matchedKeywords": {
            "critical": critical_matches,
            "high": high_matches,
            "medium": medium_matches
        },
        "highDemandSkills": high_demand_count
    }
