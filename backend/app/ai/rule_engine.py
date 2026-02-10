import re

# =========================================================
# ENTERPRISE DEPARTMENT KNOWLEDGE BASE (UPGRADED)
# =========================================================

DEPARTMENTS = {

# ---------------------------------------------------------
# HR
# ---------------------------------------------------------
"HR": {
    "keywords": [
        "job","career","opening","vacancy","resume","cv","hiring","recruitment",
        "fresher","internship","interview","apply","position","opportunity",
        "leave","vacation","holiday","day off","absence","absent","attendance",
        "not attending","unable to attend","sick","ill","health","medical",
        "doctor","pto","time off","salary","payslip","payroll","bonus",
        "offer letter","experience letter","relieving letter","benefits",
        "employee","joining","onboarding","resignation","exit","promotion"
    ],
    "phrases": [
        "leave request","leave approval","approve my leave","requesting leave",
        "sick leave","medical leave","annual leave",
        "unable to attend","taking leave tomorrow",
        "apply for job","career opportunity","job opening"
    ],
    "negative": ["invoice","payment","refund","pricing","bug"]
},

# ---------------------------------------------------------
# ACCOUNTS (Invoices & Billing docs)
# ---------------------------------------------------------
"Accounts": {
    "keywords": [
        "invoice","bill","billing","receipt","statement","gst","tax",
        "invoice copy","billing address","invoice details",
        "purchase order","po number","invoice number",
        "billing issue","bill copy"
    ],
    "phrases": [
        "send invoice","need invoice","invoice mismatch",
        "bill details","payment receipt","invoice correction"
    ],
    "negative": ["refund","charged","failed payment"]
},

# ---------------------------------------------------------
# FINANCE (Money issues)
# ---------------------------------------------------------
"Finance": {
    "keywords": [
        "refund","overcharged","double payment","charged twice",
        "payment failed","transaction failed","money back",
        "refund status","reimbursement","deducted",
        "credit card","debit card","bank transaction"
    ],
    "phrases": [
        "request refund","refund my money",
        "money deducted","payment failed",
        "wrong charge","charged twice"
    ],
    "negative": ["invoice copy"]
},

# ---------------------------------------------------------
# SALES (Buying interest)
# ---------------------------------------------------------
"Sales": {
    "keywords": [
        "price","pricing","quote","purchase","buy","subscription",
        "plan","cost","quotation","license","enterprise plan",
        "trial","upgrade","downgrade"
    ],
    "phrases": [
        "price quote","request demo","buy your product",
        "pricing details","sales inquiry","want to purchase"
    ],
    "negative": ["bug","error","not working"]
},

# ---------------------------------------------------------
# MARKETING (Partnerships & Promotion)
# ---------------------------------------------------------
"Marketing": {
    "keywords": [
        "marketing","campaign","promotion","advertising",
        "brand","social media","seo","content","newsletter",
        "press","media","influencer","collaboration","sponsor"
    ],
    "phrases": [
        "marketing partnership","promotion opportunity",
        "brand collaboration","social media collaboration",
        "partnership request"
    ],
    "negative": ["buy","purchase","price"]
},

# ---------------------------------------------------------
# SUPPORT (Technical help)
# ---------------------------------------------------------
"Support": {
    "keywords": [
        "help","issue","problem","error","bug","not working",
        "failed","crash","broken","unexpected error",
        "unable to use","system down","downtime"
    ],
    "phrases": [
        "technical issue","need help","facing issue",
        "system error","app not working","website down"
    ],
    "negative": ["password","login"]
},

# ---------------------------------------------------------
# IT (Access problems)
# ---------------------------------------------------------
"IT": {
    "keywords": [
        "login","password","access","vpn","account access",
        "reset password","cannot login","sign in",
        "authentication","2fa","otp","unlock account"
    ],
    "phrases": [
        "forgot password","reset my password",
        "login issue","cannot access account"
    ],
    "negative": ["refund"]
},

# ---------------------------------------------------------
# SECURITY
# ---------------------------------------------------------
"Security": {
    "keywords": [
        "security","breach","hack","hacked","privacy",
        "data leak","suspicious","unauthorized",
        "phishing","fraud","compromised"
    ],
    "phrases": [
        "security concern","account hacked",
        "data breach","suspicious activity"
    ],
    "negative": []
},

# ---------------------------------------------------------
# LEGAL
# ---------------------------------------------------------
"Legal": {
    "keywords": [
        "legal","contract","agreement","terms","compliance",
        "gdpr","nda","lawsuit","legal notice","copyright"
    ],
    "phrases": [
        "review contract","terms and conditions",
        "legal notice","sign nda"
    ],
    "negative": []
},

# ---------------------------------------------------------
# OPERATIONS
# ---------------------------------------------------------
"Operations": {
    "keywords": [
        "vendor","shipment","delivery","logistics","dispatch",
        "tracking","shipping","order delay","supply",
        "order status","warehouse"
    ],
    "phrases": [
        "delivery delay","shipment status",
        "order not delivered","vendor inquiry"
    ],
    "negative": []
},

# ---------------------------------------------------------
# PROCUREMENT (NEW)
# ---------------------------------------------------------
"Procurement": {
    "keywords": [
        "purchase order","rfq","rfi","rfp",
        "supplier","quotation request","vendor registration"
    ],
    "phrases": [
        "become a vendor","supplier registration",
        "request for quotation"
    ],
    "negative": []
}

}

# =========================================================
# PRIORITY DETECTION
# =========================================================

HIGH_PRIORITY_WORDS = ["urgent","asap","immediately","critical","security breach"]
MEDIUM_PRIORITY_WORDS = ["soon","important","please respond"]

def detect_priority(text: str) -> str:
    if any(w in text for w in HIGH_PRIORITY_WORDS):
        return "High"
    if any(w in text for w in MEDIUM_PRIORITY_WORDS):
        return "Medium"
    return "Low"

# =========================================================
# TEXT NORMALIZATION
# =========================================================

def normalize(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^\w\s]", " ", text)
    return text

# =========================================================
# SCORING ENGINE (FINAL)
# =========================================================

def score_department(text: str, dept_data: dict) -> int:
    score = 0

    # Phrase match = strongest
    for phrase in dept_data["phrases"]:
        if phrase in text:
            score += 6

    # Keyword match
    for kw in dept_data["keywords"]:
        if kw in text:
            score += 2

    # Negative words reduce score
    for neg in dept_data["negative"]:
        if neg in text:
            score -= 4

    return score


def compute_confidence(score: int) -> int:
    if score >= 12: return 95
    if score >= 8:  return 90
    if score >= 5:  return 80
    if score >= 3:  return 70
    if score >= 1:  return 60
    return 50

# =========================================================
# MAIN RULE ENGINE
# =========================================================

def analyze_with_rules(text: str) -> dict:
    clean = normalize(text)

    best_dept = "Admin"
    best_score = 0

    for dept, data in DEPARTMENTS.items():
        score = score_department(clean, data)

        if score > best_score:
            best_score = score
            best_dept = dept

    confidence = compute_confidence(best_score)
    priority = detect_priority(clean)

    intent = f"{best_dept} Request" if best_dept != "Admin" else "Unclassified"

    return {
        "intent": intent,
        "department": best_dept,
        "confidence": confidence,
        "priority": priority,
        "engine": "rules"
    }
