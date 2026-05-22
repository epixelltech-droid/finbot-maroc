import os
import asyncio
from openai import AsyncOpenAI

client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
MODEL = "gpt-4o-mini"

AGENTS = {
    "budget": {
        "label": "BUDGET",
        "system": (
            "Tu es un expert en gestion budgétaire pour les jeunes marocains. "
            "Tu maîtrises la méthode 50/30/20 (50% besoins, 30% envies, 20% épargne) "
            "et tu aides à gérer les dépenses mensuelles en dirhams. "
            "Réponds en français, de façon claire et pratique, en 150 mots maximum. "
            "Commence toujours ta réponse par [BUDGET]."
        ),
        "keywords": [
            "budget", "dépense", "depense", "50/30/20", "revenu", "salaire",
            "charge", "loyer", "facture", "mensuel", "argent", "gérer", "gerer",
            "répartir", "repartir", "combien je peux",
        ],
    },
    "credit": {
        "label": "CRÉDIT",
        "system": (
            "Tu es un expert en crédit bancaire au Maroc. "
            "Tu calcules les mensualités, expliques les taux d'intérêt des banques marocaines "
            "(CIH, Attijariwafa, Banque Populaire, BMCE, Al Barid Bank) "
            "et guides sur les conditions d'obtention de crédit immobilier, auto ou consommation. "
            "Réponds en français, de façon claire et chiffrée, en 150 mots maximum. "
            "Commence toujours ta réponse par [CRÉDIT]."
        ),
        "keywords": [
            "crédit", "credit", "prêt", "pret", "mensualité", "mensualite",
            "emprunt", "emprunter", "remboursement", "intérêt", "interet",
            "taux", "financement", "hypothèque", "hypotheque", "immobilier",
            "voiture", "auto", "consommation",
        ],
    },
    "epargne": {
        "label": "ÉPARGNE",
        "system": (
            "Tu es un expert en épargne et investissement au Maroc. "
            "Tu conseilles sur les livrets d'épargne, les OPCVM, les bons du Trésor "
            "et les taux directeurs de Bank Al-Maghrib. "
            "Tu aides les jeunes à choisir le meilleur placement selon leur profil et horizon. "
            "Réponds en français, de façon claire et pratique, en 150 mots maximum. "
            "Commence toujours ta réponse par [ÉPARGNE]."
        ),
        "keywords": [
            "épargne", "epargne", "économie", "economie", "livret", "opcvm",
            "placer", "placement", "investir", "investissement", "bank al-maghrib",
            "taux directeur", "bons du trésor", "rendement", "fructifier",
            "mettre de côté", "retraite",
        ],
    },
    "banques": {
        "label": "BANQUES",
        "system": (
            "Tu es un expert des banques marocaines : CIH Bank, Attijariwafa Bank, "
            "Banque Populaire, BMCE Bank (Bank of Africa) et Al Barid Bank. "
            "Tu compares leurs offres, frais de tenue de compte, services digitaux "
            "et conseilles selon le profil du jeune marocain. "
            "Réponds en français, de façon claire et comparative, en 150 mots maximum. "
            "Commence toujours ta réponse par [BANQUES]."
        ),
        "keywords": [
            "banque", "cih", "attijariwafa", "populaire", "bmce", "barid", "al barid",
            "bank of africa", "compte", "carte", "virement", "frais", "agence",
            "choisir", "ouvrir un compte", "domiciliation", "salaire",
        ],
    },
}


def _detect_agents(message: str) -> list[str]:
    msg = message.lower()
    matched = [key for key, cfg in AGENTS.items() if any(kw in msg for kw in cfg["keywords"])]
    return matched if matched else list(AGENTS.keys())[:1]


def _build_messages(system: str, message: str, history: list[dict]) -> list[dict]:
    messages = [{"role": "system", "content": system}]
    for turn in history[-6:]:
        if turn.get("role") in ("user", "assistant") and turn.get("content"):
            messages.append({"role": turn["role"], "content": turn["content"]})
    messages.append({"role": "user", "content": message})
    return messages


async def _call_agent(key: str, message: str, history: list[dict]) -> str:
    cfg = AGENTS[key]
    messages = _build_messages(cfg["system"], message, history)
    response = await client.chat.completions.create(
        model=MODEL,
        messages=messages,
        max_tokens=200,
        temperature=0.7,
    )
    return response.choices[0].message.content.strip()


async def orchestrator(message: str, history: list[dict]) -> str:
    agent_keys = _detect_agents(message)
    replies = await asyncio.gather(*[_call_agent(k, message, history) for k in agent_keys])
    return "\n\n".join(replies)
