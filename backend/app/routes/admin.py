
from flask import Blueprint, request, jsonify, session
import os
from functools import wraps
from ..extensions import get_db

admin_bp = Blueprint("admin", __name__)


def admin_required(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        if not session.get("is_admin"):
            return jsonify({
                "success": False,
                "message": "Unauthorized access."
            }), 401
        return func(*args, **kwargs)
    return wrapper


@admin_bp.route("/admin/login", methods=["POST"])
def admin_login():
    data = request.get_json(silent=True) or {}
    password = str(data.get("password", ""))

    admin_password = os.getenv("ADMIN_PASSWORD")

    if not admin_password:
        return jsonify({
            "success": False,
            "message": "Admin password is not configured."
        }), 500

    if password != admin_password:
        return jsonify({
            "success": False,
            "message": "Invalid password."
        }), 401

    session["is_admin"] = True

    return jsonify({
        "success": True,
        "message": "Admin login successful."
    })


@admin_bp.route("/admin/messages", methods=["GET"])
@admin_required
def get_messages():
    with get_db() as connection:
        rows = connection.execute(
            """SELECT id, name, email, subject, message, created_at
               FROM contacts
               ORDER BY id DESC"""
        ).fetchall()

    messages = [dict(row) for row in rows]

    return jsonify({
        "success": True,
        "messages": messages
    })


@admin_bp.route("/admin/logout", methods=["POST"])
@admin_required
def admin_logout():
    session.clear()

    return jsonify({
        "success": True,
        "message": "Logged out successfully."
    })
