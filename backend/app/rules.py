def decide(ai: dict):
    if ai["confidence"] >= 75:
        return {
            "assigned_to": ai["department"],
            "status": "auto_routed",
            "reply": f"Your request has been forwarded to our {ai['department']} team."
        }
    else:
        return {
            "assigned_to": "Admin",
            "status": "needs_review",
            "reply": "Your request is being reviewed by our team."
        }
