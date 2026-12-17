import json
from pathlib import Path

BOT = Path(r"C:\Users\Guest123\Desktop\Musicabbona bot\Musicabbona_Playlist_Bot")

ids = {
    "4XpkTx0Y6UsYtIrWSH6JgG",
    "5rmYNfTYTIvu8Df6R3OPRn"
}

print("RICERCA NEI DATI DEL BOT\n")

for file in BOT.rglob("*.json"):
    try:
        d = json.loads(file.read_text(encoding="utf-8"))
    except Exception:
        continue

    if isinstance(d, dict):
        spotify_id = d.get("spotify_id") or d.get("source_spotify_id")

        if spotify_id in ids:
            print("ID:", spotify_id)
            print("Nome:", d.get("name", d.get("title", "Non indicato")))
            print("File:", file)
            print("-" * 50)