"""Reproduce the content ranking with a sparse indicator matrix."""
import json
from pathlib import Path

from sklearn.metrics.pairwise import cosine_similarity
from sklearn.preprocessing import MultiLabelBinarizer


def rank(games, seed, platform, preferences):
    allowed = sorted((g for g in games if g["name"] != seed and platform in g["platforms"]),
                     key=lambda g: g["name"])
    if not allowed or not preferences:
        return []
    features = MultiLabelBinarizer(sparse_output=True)
    matrix = features.fit_transform([preferences] + [g["tags"] for g in allowed])
    scores = cosine_similarity(matrix[:1], matrix[1:])[0]
    rows = [(game["name"], round(float(score), 6))
            for game, score in zip(allowed, scores) if score > 0]
    return sorted(rows, key=lambda row: -row[1])


if __name__ == "__main__":
    games = json.loads(Path(__file__).with_name("catalogue.json").read_text())
    best = rank(games, games[0]["name"], "PC", games[0]["tags"])
    assert best[:2] == [("Lunar Drift", 1), ("Moss Valley", 0.666667)]
    for name, score in best:
        print(f"{name:20s} {score:.1%}")
