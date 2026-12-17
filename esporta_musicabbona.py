
import json
import re
import html
from pathlib import Path
from datetime import datetime

# CARTELLE
BOT = Path(r"C:\Users\Guest123\Desktop\Musicabbona bot\Musicabbona_Playlist_Bot")
SITE = Path(__file__).resolve().parent
PLAYLIST_DIR = BOT / "dati" / "playlist"

# MEMBRI UFFICIALI
MEMBRI = {
    "ambrogio isgrò": "Ambrogio Isgrò",
    "tonino mancuso": "Tonino Mancuso",
    "il rimanente": "Il Rimanente",
    "salvatore parrocchiale": "Salvatore Parrocchiale",
    "benny": "Benedetto Recupero",
    "benedetto recupero": "Benedetto Recupero",
    "en zo bilardo": "Enzo Bilardo",
    "enzo bilardo": "Enzo Bilardo",
    "franco mancuso": "Franco Mancuso",
    "bartolo mancuso": "Bartolo Mancuso",
    "nico isgrò": "Nico Isgrò",
    "marco isgrò": "Marco Isgrò",
    "fabrizio scibilia": "Fabrizio Scibilia",
    "francesco la macchia": "Francesco La Macchia",
    "giuseppe ragno": "Peppe Ragno",
    "peppe ragno": "Peppe Ragno",
    "alessandro bilardo": "Alessandro Bilardo",
    "piero lamancusa": "Piero Lamancusa",
    "salvo maio": "Salvo Maio",
    "miscela sonica": "Salvo Maio",
    "barfly alessandro": "Barfly Alessandro",
    "flm": "flm",
}

# Alias aggiuntivi
ALIAS = {
    "nessun confine": "Tonino Mancuso",
    "tonino mancuso aka nessun confine": "Tonino Mancuso",
    "benny recupero": "Benedetto Recupero",
    "giuseppe": "Peppe Ragno",
    "ambrogio isgro": "Ambrogio Isgrò",
    "nico isgro": "Nico Isgrò",
    "marco isgro": "Marco Isgrò",
}


def normalizza_autore(descrizione):
    testo = html.unescape(str(descrizione or ""))
    testo = re.sub(r"<[^>]+>", "", testo)

    pattern = (
        r"(?:a cura d[ie]|curata da|curato da|"
        r"playlist di|selezione di)\s+([^.;\n]+)"
    )

    risultati = list(re.finditer(pattern, testo, re.IGNORECASE))

    if not risultati:
        return None

    # Prende l'ultima attribuzione esplicita presente nella descrizione
    autore = risultati[-1].group(1).strip().strip('"\' ')

    # Elimina eventuali note aggiunte dopo il nome
    autore = re.split(r"\s+-\s+", autore)[0].strip()

    if not autore:
        return None

    chiave = autore.lower()

    # Normalizza i membri ufficiali e i loro alias
    if chiave in ALIAS:
        return ALIAS[chiave]

    for nome, canonico in MEMBRI.items():
        if nome.lower() in chiave:
            return canonico

    # Conserva anche gli autori esterni
    return autore

def carica_collegamenti():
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

            links = collegamenti.setdefault(spotify_id, {})

            youtube_id = d.get("youtube_playlist_id")
            if youtube_id and d.get("privacy_status") == "public":
                links["YouTube"] = (
                    "https://www.youtube.com/playlist?list=" + youtube_id
                )

            tidal_id = d.get("tidal_playlist_id")
            if tidal_id and d.get("status") == "complete":
                links["TIDAL"] = (
                    "https://tidal.com/browse/playlist/" + tidal_id
                )

    return collegamenti


def data_7x7(nome):
    m = re.search(r"2025/(\d{2})/(\d{2})", nome)
    if m:
        return f"2025-{m.group(1)}-{m.group(2)}"
    return None



def crea_record(d, collegamenti):
    nome = d.get("name", "")
    nome_pulito = nome.strip()
    spotify_id = d.get("spotify_id", "")
    descrizione = html.unescape(str(d.get("description", "")))
    autore = normalizza_autore(descrizione)

    AUTORI_VERIFICATI = {
        "1BAhzW3RhS7vXXRHgVUZuz": "Il Rimanente",
        "0xHIsOJxUMlUdEOVEGdh2V": "Barfly Alessandro",
        "4vd7BuhaBuyloEVNWsMEbt": "Il Rimanente",
        "5BsFXFGehwliegFqSkUu9E": "Shane Embury",
        "1DE1qvHMb6GjFyRO1tF1Re": "Matt Heafy",
        "2bi92kEqKZGe90R4E35ji3": "Justin Pearson",
        "4sSLGMpzAsOX76TOPqy5bC": "Jacob Bannon",
        "4O0Do2GgFAGuQsfkAUv5Mc": "Thomas Haake",
    }

    if spotify_id in AUTORI_VERIFICATI:
        autore = AUTORI_VERIFICATI[spotify_id]

    if spotify_id == "6wyLMRpk4uywvjd7Brs3C7":
        autore = None

    record = {
        "id": spotify_id,
        "title": nome,
        "description": descrizione,
        "author": autore,
        "isMember": autore in set(MEMBRI.values()) if autore else False,
        "tracks": d.get("tracks", []),
        "links": {"Spotify": d.get("spotify_url", "")},
        "collections": [],
        "year": None,
        "period": None,
        "episode": None,
        "date": None,
        "cover": None
    }
    record["links"].update(collegamenti.get(spotify_id, {}))

    # 7x7 del 2025: data nel titolo
    m = re.match(
        r"^Musicabbona\s*-\s*7\s*x\s*7\s*-\s*(2025)/(\d{2})/(\d{2})$",
        nome_pulito,
        re.IGNORECASE
    )

    if m:
        record["collections"].append("7x7")
        record["year"] = 2025
        record["date"] = f"{m.group(1)}-{m.group(2)}-{m.group(3)}"

        if record["isMember"]:
            record["collections"].append("musicabbona")

        return record

    # 7x7 numerate del 2026
    m = re.match(
        r"^Musicabbona\s*-\s*7\s*x\s*7\s*-\s*2026\s*-\s*(\d+)(.*)$",
        nome_pulito,
        re.IGNORECASE
    )

    if m:
        numero = int(m.group(1))
        resto = m.group(2)

        record["collections"].append("7x7")
        record["year"] = 2026
        record["episode"] = numero

        # L'asterisco indica un contributo di un membro
        if "*" in resto:
            record["isMember"] = True
            record["collections"].append("musicabbona")

        return record

    # Deriva Extra: pagina separata
    m = re.match(r"^Deriva Extra\s+(\d+)", nome_pulito, re.IGNORECASE)

    if m:
        record["collections"].append("deriva-extra")
        record["episode"] = int(m.group(1))
        return record

    # Deriva numerata
    m = re.match(r"^Deriva\s+(\d{3})\b", nome_pulito, re.IGNORECASE)

    if m:
        numero = int(m.group(1))
        record["collections"].append("deriva")
        record["episode"] = numero
        record["year"] = 2025 if numero <= 11 else 2026

        if record["isMember"]:
            record["collections"].append("musicabbona")

        return record

    # La Playlist numerata 01-48
    m = re.match(r"^Musicabbona\s+(\d{2})\s+-", nome_pulito, re.IGNORECASE)

    if m:
        numero = int(m.group(1))

        if not 1 <= numero <= 48:
            return None

        # Del numero 46 teniamo soltanto la versione scelta
        if numero == 46 and spotify_id != "5GJUMwBSqApTRsO2SE3kyp":
            return None

        record["collections"].append("la-playlist")
        record["episode"] = numero

        if numero <= 27:
            record["period"] = "2018–2024"
        elif numero <= 35:
            record["year"] = 2025
        else:
            record["year"] = 2026

        if record["isMember"]:
            record["collections"].append("musicabbona")

        return record

    return None

def main():
    if not PLAYLIST_DIR.exists():
        print("ERRORE: cartella del bot non trovata:", PLAYLIST_DIR)
        return

    collegamenti = carica_collegamenti()
    records = []
    esclusi = []

    for file in sorted(PLAYLIST_DIR.glob("*.json")):
        try:
            d = json.loads(file.read_text(encoding="utf-8"))
        except Exception:
            continue

        record = crea_record(d, collegamenti)

        if record:
            records.append(record)
        elif d.get("name", "").startswith(
            ("Musicabbona Extra", "Musicabbona presenta", "Musicabbona test")
        ):
            esclusi.append(d.get("name", ""))

    records.sort(
        key=lambda x: (
            x["collections"][0],
            x["year"] or 0,
            x["episode"] or 0,
            x["title"]
        )
    )

    risultato = {
        "generated_at": datetime.now().isoformat(timespec="seconds"),
        "total": len(records),
        "playlists": records
    }

    destinazione = SITE / "src" / "data" / "archivio_anteprima.json"
    destinazione.write_text(
        json.dumps(risultato, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    print("\nESPORTAZIONE DI PROVA COMPLETATA")
    print("Playlist esportate:", len(records))
    print("Collegamenti multipiattaforma trovati:", len(collegamenti))
    print("File creato:", destinazione)

    for categoria in ("7x7", "la-playlist", "deriva", "deriva-extra"):
        conteggio = sum(
            categoria in r["collections"] for r in records
        )
        print(f"{categoria}: {conteggio}")

    membri = sorted({
        r["author"] for r in records
        if r["isMember"] and r["author"]
    })

    print("\nAutori membri riconosciuti:")
    for membro in membri:
        print("-", membro)

    print("\nEsclusioni riconosciute:")
    for nome in esclusi:
        print("-", nome)


if __name__ == "__main__":
    main()
