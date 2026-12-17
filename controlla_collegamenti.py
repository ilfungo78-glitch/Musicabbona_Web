import json
from pathlib import Path

SITE = Path(__file__).resolve().parent
BOT = SITE.parent / "Musicabbona bot" / "Musicabbona_Playlist_Bot"

archivio = json.loads(
    (SITE / "src/data/archivio_anteprima.json").read_text(encoding="utf-8")
)

ids_archivio = {p["id"] for p in archivio["playlists"]}

collegamenti = {}

cartelle = [
    BOT / "dati",
    BOT / "Moduli" / "Tidal" / "Dati"
]

for cartella in cartelle:
    if not cartella.exists():
        continue

    for file in cartella.glob("*.json"):
        if not (
            file.name.startswith("youtube_playlist_")
            or file.name.startswith("tidal_playlist_")
        ):
            continue

        try:
            d = json.loads(file.read_text(encoding="utf-8"))
        except Exception:
            continue

        spotify_id = d.get("source_spotify_id")
        if not spotify_id:
            continue

        links = collegamenti.setdefault(spotify_id, [])

        if (
            d.get("youtube_playlist_id")
            and d.get("privacy_status") == "public"
        ):
            links.append("YouTube")

        if (
            d.get("tidal_playlist_id")
            and d.get("status") == "complete"
        ):
            links.append("TIDAL")

print("ID con collegamenti nei file:", len(collegamenti))
print("ID presenti nell'archivio:", len(ids_archivio))
print("ID collegati presenti nell'archivio:",
      len(set(collegamenti) & ids_archivio))
print("ID collegati fuori dall'archivio:",
      len(set(collegamenti) - ids_archivio))

print("\nID collegati fuori dall'archivio:")
for spotify_id in sorted(set(collegamenti) - ids_archivio):
    print("-", spotify_id, collegamenti[spotify_id])