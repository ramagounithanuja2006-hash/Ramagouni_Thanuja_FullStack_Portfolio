
from flask import Flask, jsonify
from flask_cors import CORS

from backend.config import Config
from .extensions import init_db
from .routes.contact import contact_bp
from .routes.projects import projects_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app)

    # Initialize SQLite database
    init_db(app)

    # Register API routes
    app.register_blueprint(contact_bp, url_prefix="/api")
    app.register_blueprint(projects_bp, url_prefix="/api")

    @app.route("/")
    def home():
        return jsonify({
            "success": True,
            "message": "Portfolio Backend is running!"
        })

    @app.route("/api/health")
    def health():
        return jsonify({
            "success": True,
            "database": "SQLite",
            "message": "Backend is working!"
        })

    return app
