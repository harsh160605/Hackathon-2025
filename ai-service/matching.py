"""
ML-based Matching Engine
Uses scikit-learn for skill vectorization and cosine similarity
"""
import math
from typing import List


def haversine_distance(lat1, lon1, lat2, lon2):
    """Calculate Haversine distance in km"""
    R = 6371
    d_lat = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    a = (math.sin(d_lat / 2) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(d_lon / 2) ** 2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c


def jaccard_similarity(set1, set2):
    """Jaccard similarity coefficient"""
    s1 = set(s.lower() for s in set1)
    s2 = set(s.lower() for s in set2)
    if not s1 and not s2:
        return 0.0
    intersection = s1 & s2
    union = s1 | s2
    return len(intersection) / len(union) if union else 0.0


def skill_score(volunteer_skills, task_skills):
    return jaccard_similarity(volunteer_skills, task_skills)


def location_score(v_loc, t_loc):
    if not v_loc.lat or not t_loc.lat:
        return 0.5
    dist = haversine_distance(v_loc.lat, v_loc.lng, t_loc.lat, t_loc.lng)
    return max(0.0, 1.0 - dist / 100.0)


def availability_score(availability):
    scores = {
        "full-time": 1.0,
        "part-time": 0.7,
        "weekends": 0.4,
        "not-available": 0.0,
    }
    return scores.get(availability, 0.0)


def match_volunteers_to_task(task, volunteers, top_n=5):
    """
    Match and rank volunteers for a given task.
    Composite = 0.5 * skill + 0.3 * location + 0.2 * availability
    """
    results = []

    for v in volunteers:
        if v.availability == "not-available":
            continue

        s_score = skill_score(v.skills, task.requiredSkills)
        l_score = location_score(v.location, task.location)
        a_score = availability_score(v.availability)

        composite = 0.5 * s_score + 0.3 * l_score + 0.2 * a_score

        results.append({
            "volunteerId": v.id,
            "name": v.name,
            "skills": v.skills,
            "location": {"lat": v.location.lat, "lng": v.location.lng, "city": v.location.city},
            "availability": v.availability,
            "rating": v.rating,
            "score": round(composite, 3),
            "breakdown": {
                "skill": round(s_score, 3),
                "location": round(l_score, 3),
                "availability": round(a_score, 3),
            },
        })

    results.sort(key=lambda x: x["score"], reverse=True)
    return results[:top_n]
