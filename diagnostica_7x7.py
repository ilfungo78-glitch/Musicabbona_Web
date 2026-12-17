
import json
import re
from pathlib import Path

cartella = Path(
    r"C:\Users\Guest123\Desktop\Musicabbona bot\Musicabbona_Playlist_Bot\dati\playlist"
)

pattern = re.compile(
    r"^Musicabbona\s*-\s*7\s*x\s*7\s*-\s*(2025|2026)\s*-\s*(.*)",
    re.IGNORECASE
)

for file in sorted(cartella.glob("*.json")):
    try:
        d = json.loads(file.read_text(encoding="utf-8"))
    except Exception:
        continue

    nome = d.get("name", "")

    if "7 x 7" not in nome.lower():
        continue

    m = pattern.match(nome)

    if not m:
        print("NON RICONOSCIUTA:", nome)
    elif m.group(1) == "2026":
        resto = m.group(2)
        if not re.match(r"\d+", resto):
            print("2026 SENZA NUMERO:", nome)

print("\nVerifica terminata.")
