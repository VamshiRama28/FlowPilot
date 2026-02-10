from transformers import pipeline

LABELS = [
    "HR", "Accounts", "Finance", "Sales", "Marketing",
    "Support", "IT", "Security", "Legal", "Operations"
]

_classifier = None

def _load():
    global _classifier
    if _classifier is None:
        _classifier = pipeline(
            "zero-shot-classification",
            model="facebook/bart-large-mnli"
        )

def analyze_with_local_model(text: str) -> dict:
    _load()
    result = _classifier(text, LABELS)
    top = result["labels"][0]
    score = int(result["scores"][0] * 100)

    return {
        "intent": top,
        "department": top,
        "confidence": score,
        "engine": "local_ai"
    }
