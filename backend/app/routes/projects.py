
from flask import Blueprint, jsonify

projects_bp = Blueprint("projects", __name__)

PROJECTS = [
    {
        "id": 1,
        "title": "HeartGuard AI",
        "description": "AI-powered heart health platform concept.",
        "image": "assets/images/heartguard.jpg",
        "technologies": [
            "AI/ML",
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "live_demo": "HEARTGUARD_LIVE_DEMO_LINK",
        "github": "HEARTGUARD_GITHUB_LINK"
    },
    {
        "id": 2,
        "title": "MERN Calculator",
        "description": "Responsive calculator application with a clean interface.",
        "image": "assets/images/calculator.jpg",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "live_demo": "CALCULATOR_LIVE_DEMO_LINK",
        "github": "CALCULATOR_GITHUB_LINK"
    },
    {
        "id": 3,
        "title": "QuizCraft",
        "description": "QuizCraft is a dynamic quiz application that allows users to answer interactive questions, track their scores, and test their knowledge with a timer.",
        "image": "assets/images/quizcraft.png",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "live_demo": "https://ramagounithanuja2006-hash.github.io/QuizCraft/",
        "github": "https://github.com/ramagounithanuja2006-hash/QuizCraft"
    }
]


@projects_bp.get("/projects")
def get_projects():
    return jsonify(PROJECTS)
