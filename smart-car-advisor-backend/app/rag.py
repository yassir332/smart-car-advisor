import pandas as pd
from sentence_transformers import SentenceTransformer
import numpy as np
import faiss
import os

# ============================================
# 1. Charger la base de données des voitures
# ============================================
def load_cars():
    df = pd.read_csv("app/data/cars_500_clean.csv")

    return df


# ==================================================
# 2. Préparer le modèle d'embeddings SentenceTransformers
# ==================================================
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


# ==================================================
# 3. Transformer une ligne en texte utile pour le RAG
# ==================================================
def create_car_text(row):
    return (
        f"{row['marque']} {row['modele']} "
        f"prix {row['prix']} euros, type {row['type']}, "
        f"{row['puissance']} chevaux, consommation {row['consommation']} L/100km, "
        f"style {row['style']}. {row['description']}"
    )


# ==================================================
# 4. Générer les embeddings de toutes les voitures
# ==================================================
def generate_embeddings(df):
    texts = df.apply(create_car_text, axis=1).tolist()
    embeddings = model.encode(texts, normalize_embeddings=True)
    return np.array(embeddings)


# ==================================================
# 5. Construire et sauvegarder l'index FAISS
# ==================================================
def build_faiss_index(embeddings):
    dim = embeddings.shape[1]      # dimension des vecteurs
    index = faiss.IndexFlatL2(dim) # index FAISS de base (L2)
    index.add(embeddings)

    # chemin pour sauvegarder
    faiss_path = "app/vectorstore/faiss.index"
    faiss.write_index(index, faiss_path)

    print("Index FAISS créé et sauvegardé !")


# ==================================================
# 6. Exécution standalone (pour générer FAISS)
# ==================================================
if __name__ == "__main__":
    df = load_cars()
    print("Nombre de voitures chargées :", len(df))

    embeddings = generate_embeddings(df)
    print("Embeddings générés :", embeddings.shape)

    build_faiss_index(embeddings)

