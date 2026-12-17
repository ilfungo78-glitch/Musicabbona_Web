
import json
from pathlib import Path

file = Path("src/data/archivio_anteprima.json")
dati = json.loads(file.read_text(encoding="utf-8"))
playlists = dati["playlists"]

sette = [p for p in playlists if "7x7" in p["collections"]]

membri_2026 = [
    p for p in sette
    if p["year"] == 2026 and p["episode"] is not None
    and "*" in p["title"]
]

print("CONTROLLO ARCHIVIO MUSICABBONA")
print("-" * 40)

print("7x7 2025:", sum(p["year"] == 2025 for p in sette))
print("7x7 2026:", sum(p["year"] == 2026 for p in sette))
print("7x7 2026 con asterisco:", len(membri_2026))

print("\nEDIZIONI 2026 DEI MEMBRI:")
for p in sorted(membri_2026, key=lambda x: x["episode"] or 0):
    print(
        f'{p["episode"]:02d} | '
        f'{p["author"] or "AUTORE NON RICONOSCIUTO"} | '
        f'{p["id"]}'
    )
    if "musicabbona" not in p["collections"]:
        print("  ERRORE: manca dalla raccolta Musicabbona")

print("\nAUTORI NON RICONOSCIUTI TRA LE EDIZIONI CON ASTERISCO:")
mancanti = [p for p in membri_2026 if not p["author"]]
for p in mancanti:
    print(p["episode"], "|", p["title"])

print("\nTOTALE PLAYLIST NEL FILE:", len(playlists))
