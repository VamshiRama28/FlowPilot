from .rule_engine import analyze_with_rules
from .local_ai_engine import analyze_with_local_model

THRESHOLD = 70

def analyze_message(text: str) -> dict:
    ai = analyze_with_rules(text)

    if ai["confidence"] < THRESHOLD:
        ai = analyze_with_local_model(text)

    return ai
