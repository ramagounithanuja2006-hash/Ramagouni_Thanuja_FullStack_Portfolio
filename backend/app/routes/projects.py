
from flask import Blueprint, jsonify

projects_bp = Blueprint("projects", __name__)

PROJECTS = [
    
    {
        "id": 1,
        "title": "MERN Calculator",
        "description": "Calculator is a simple and responsive web application that performs basic arithmetic operations with a clean, user-friendly interface.",
        "image": "assets/images/e34a8b9c-696a-4f04-8613-6d7d27a72ec3.png",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "live_demo": "CALCULATOR_LIVE_DEMO_LINK",
        "github": "CALCULATOR_GITHUB_LINK"
    },
    {
            "id": 2,
            "title": "MindNest",
            "description": "Mind Nest is a mental wellness platform designed for students to manage stress, track their mood, and improve emotional well-being through AI support and self-care tips.",
            "image": "assets/images/e810763e-4bcb-4c44-af31-1e6bb2bf6608.png",
            "technologies": [
                "AI/ML",
                "HTML",
                "CSS",
                "JavaScript"
            ],
            "live_demo": "https://v0-mind-nest-website-design-kiidh6o3u.vercel.app",
            "github": "HEARTGUARD_GITHUB_LINK"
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
            "Python"
            "MySQL"

        ],
        "live_demo": "https://ramagounithanuja2006-hash.github.io/QuizCraft/",
        "github": "https://github.com/ramagounithanuja2006-hash/QuizCraft"
    },
        {
        "id": 4,
        "title": "Vision Trust",
        "description": "Vision Trust is a non-profit platform dedicated to supporting underprivileged communities through education, healthcare, donations, and social welfare initiatives to create a brighter future.",
        "image": "assets/images/7088ac5c-ba74-4802-972c-f3d3fa3c9f8b.png",
        "technologies": [
            "Python",
            "HTML",
            "CSS",
            "JavaScript"
            "Bootstrap"
            "MySQL"
        ],
        "live_demo": "https://vision-trust.vercel.app/",
        "github": "https://github.com/ramagounithanuja2006-hash/VisionTrust"
    }
]


@projects_bp.get("/projects")
def get_projects():
    return jsonify(PROJECTS)
