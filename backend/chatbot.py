# ==========================================
# AgriMitra AI Chatbot
# RAG + Mamba
# ==========================================

import torch
from transformers import AutoTokenizer, AutoModelForCausalLM

from knowledge import retrieve_knowledge


# ------------------------------------------
# Load Mamba Model (Load only once)
# ------------------------------------------

MODEL_NAME = "state-spaces/mamba-790m-hf"

device = "cuda" if torch.cuda.is_available() else "cpu"

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

mamba_model = AutoModelForCausalLM.from_pretrained(
    MODEL_NAME,
    torch_dtype=torch.float16 if torch.cuda.is_available() else torch.float32
)

mamba_model.to(device)

print("✅ Mamba Loaded Successfully")


# ------------------------------------------
# Simple Keyword Retrieval
# ------------------------------------------

def retrieve_answer(question, info):

    q = question.lower()

    if any(word in q for word in ["cause", "occur", "reason", "why"]):
        return info["cause"]

    elif any(word in q for word in ["symptom", "sign"]):
        return info["symptoms"]

    elif any(word in q for word in ["treatment", "medicine", "spray", "fungicide"]):
        return info["treatment"]

    elif "organic" in q:
        return info["organic"]

    elif any(word in q for word in ["prevent", "precaution"]):
        return info["prevention"]

    elif any(word in q for word in ["weather", "rain"]):
        return info["weather"]

    elif any(word in q for word in ["irrigation", "water"]):
        return info["irrigation"]

    elif any(word in q for word in ["fertilizer", "fertiliser", "npk"]):
        return info["fertilizer"]

    elif "harvest" in q:
        return info["harvest"]

    return None


# ------------------------------------------
# Ask Chatbot
# ------------------------------------------

# ------------------------------------------
# Ask Chatbot
# ------------------------------------------

# ------------------------------------------
# Ask Chatbot
# ------------------------------------------

def ask_chatbot(disease, question):

    info = retrieve_knowledge(disease)

    # ------------------------------------
    # Check whether question is relevant
    # ------------------------------------

    q = question.lower()

    allowed_keywords = [
        "mango",
        "blossom",
        "blight",
        "powdery",
        "disease",
        "flower",
        "fungicide",
        "spray",
        "treatment",
        "medicine",
        "symptom",
        "cause",
        "prevent",
        "prevention",
        "organic",
        "fertilizer",
        "fertiliser",
        "npk",
        "irrigation",
        "water",
        "harvest",
        "healthy",
        "orchard"
    ]

    if not any(keyword in q for keyword in allowed_keywords):

        return (
            "I am AgriMitra AI and I can only answer questions related to "
            "Mango Blossom Diseases and Agricultural practices.\n\n"
            "Please ask questions about:\n"
            "• Blossom Blight\n"
            "• Powdery Mildew\n"
            "• Disease Symptoms\n"
            "• Treatment\n"
            "• Prevention\n"
            "• Fertilizers\n"
            "• Irrigation\n"
            "• Mango Blossom Health"
        )

    # ------------------------------------
    # Retrieve answer from Knowledge Base
    # ------------------------------------

    kb_answer = retrieve_answer(question, info)

    if kb_answer:
        return kb_answer

    # ------------------------------------
    # Otherwise use Mamba
    # ------------------------------------

    prompt = f"""
You are AgriMitra AI.

Answer ONLY using the following disease information.

Disease:
{info["disease"]}

Cause:
{info["cause"]}

Symptoms:
{info["symptoms"]}

Treatment:
{info["treatment"]}

Organic:
{info["organic"]}

Prevention:
{info["prevention"]}

Weather:
{info["weather"]}

Irrigation:
{info["irrigation"]}

Fertilizer:
{info["fertilizer"]}

Harvest:
{info["harvest"]}

Farmer Question:
{question}

Give a short and simple answer in 2-4 lines.

Answer:
"""

    inputs = tokenizer(
        prompt,
        return_tensors="pt"
    ).to(device)

    outputs = mamba_model.generate(
        **inputs,
        max_new_tokens=60,
        do_sample=False,
        repetition_penalty=1.1,
        eos_token_id=tokenizer.eos_token_id,
        pad_token_id=tokenizer.eos_token_id
    )

    generated = tokenizer.decode(
        outputs[0],
        skip_special_tokens=True
    )

    answer = generated.replace(prompt, "").strip()

    return answer