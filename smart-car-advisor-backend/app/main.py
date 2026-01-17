from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import faiss
from sentence_transformers import SentenceTransformer
from openai import OpenAI
import numpy as np
from pydantic import BaseModel

class QueryRequest(BaseModel):
    query: str

app = FastAPI()

# --- Autoriser React ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Charger les données ---
df = pd.read_csv("app/data/cars_500_clean.csv")   

# --- Charger l'index FAISS ---
index = faiss.read_index("app/vectorstore/faiss.index")

# --- Charger le modèle d'embeddings ---
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")

# --- Client OpenAI/authentifie l'application avec OpenAI grâce à la clé ---



# Transformer le texte utilisateur en embedding
def embed_query(text):
    return model.encode([text], normalize_embeddings=True)


@app.post("/recommend")
def recommend(request: QueryRequest):
    query = request.query

    # Embedding utilisateur
    query_emb = embed_query(query)

    # Recherche FAISS (top 5)
    distances, indices = index.search(query_emb, 5)

    # ✔ CORRECTION IMPORTANTE : récupérer proprement les lignes
    rows = df.iloc[indices[0]]
    results = rows.to_dict(orient="records")

    # Construire contexte pour GPT
    context = "\n".join(
        [
            f"- {car['marque']} {car['modele']}, {car['prix']}€, {car['type']}, {car['puissance']}cv"
            for car in results
        ]
    )

    # Appel GPT
    completion = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "Tu es un expert automobile."},
            {
                "role": "user",
                "content": f"""
L'utilisateur cherche une voiture. Voici les meilleures options trouvées :

{context}

Donne une recommandation claire, simple et professionnelle.
"""
            }
        ]
    )

    return {
        "results": results,
       "ai_message": completion.choices[0].message.content

    }

@app.get("/")
def root():
    return {"message": "Smart Car Advisor API is running"}
