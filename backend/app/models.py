
from datetime import datetime, timezone
from bson import ObjectId

def create_contact_message(db, name, email, subject, message):
    contact = {
        "name": name,
        "email": email,
        "subject": subject,
        "message": message,
        "created_at": datetime.now(timezone.utc)
    }

    result = db.contact_messages.insert_one(contact)

    return str(result.inserted_id)
