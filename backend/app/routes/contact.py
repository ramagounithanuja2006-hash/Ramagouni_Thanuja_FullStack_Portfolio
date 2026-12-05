
from flask import Blueprint, request, jsonify
from ..extensions import get_db

contact_bp = Blueprint("contact", __name__)


@contact_bp.route("/contact", methods=["POST"])
def submit_contact():
    data = request.get_json(silent=True) or request.form

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    subject = str(data.get("subject", "")).strip()
    message = str(data.get("message", "")).strip()

    if not all([name, email, subject, message]):
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    try:
        with get_db() as connection:
            connection.execute(
                """INSERT INTO contacts (name, email, subject, message)
                   VALUES (?, ?, ?, ?)""",
                (name, email, subject, message)
            )

        return jsonify({
            "success": True,
            "message": "Message sent successfully!"
        }), 201

    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to save your message."
        }), 500
