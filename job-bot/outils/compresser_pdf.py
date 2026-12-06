"""Allège des PDF sans toucher au texte.

  python job-bot/outils/compresser_pdf.py fichier.pdf [autre.pdf ...]

Pour chaque fichier :
  - les images plus fines que 200 points par pouce sont réduites, puis enregistrées en JPEG ;
  - le contenu des pages est recompressé, les objets en double sont retirés ;
  - le fichier n'est remplacé que s'il devient plus léger.

Outils : pypdf et Pillow (pip install pypdf pillow), et « pdfimages » (poppler) pour connaître
la finesse réelle de chaque image. Sans pdfimages, les images ne sont pas réduites, seulement recompressées.
"""
from __future__ import annotations

import io
import shutil
import subprocess
import sys
from pathlib import Path

PPP_MAX = 200      # points par pouce gardés au plus
QUALITE = 75       # qualité JPEG


def finesses(pdf: Path) -> dict[int, float]:
    """Finesse (points par pouce) de chaque image, par numéro d'objet PDF. Lue avec « pdfimages -list »."""
    if not shutil.which("pdfimages"):
        return {}
    sortie = subprocess.run(["pdfimages", "-list", str(pdf)], capture_output=True, text=True).stdout
    res: dict[int, float] = {}
    for ligne in sortie.splitlines()[2:]:
        c = ligne.split()
        # colonnes : page num type width height color comp bpc enc interp objet gen x-ppi y-ppi size ratio
        if len(c) >= 14 and c[2] == "image" and c[10].isdigit():
            try:
                ppp = min(float(c[12]), float(c[13]))
            except ValueError:
                continue
            # Une même image peut servir plusieurs fois : on garde son usage le plus grand (finesse la plus basse).
            res[int(c[10])] = min(ppp, res.get(int(c[10]), ppp))
    return res


def compresser(pdf: Path) -> tuple[int, int]:
    """Compresse un PDF. Renvoie (poids avant, poids après). Le fichier ne change que s'il y a un gain."""
    from pypdf import PdfReader, PdfWriter

    avant = pdf.stat().st_size
    ppp = finesses(pdf)
    lu = PdfReader(str(pdf))
    ecrit = PdfWriter(clone_from=lu)
    vues: set[int] = set()
    for page_lue, page in zip(lu.pages, ecrit.pages):
        # La copie renumérote les objets : le numéro d'origine (celui de pdfimages) se lit dans le fichier lu.
        # Les images sortent dans le même ordre des deux côtés.
        for origine, image in zip(page_lue.images, page.images):
            ref = getattr(origine, "indirect_reference", None)
            num = ref.idnum if ref is not None else None
            copie = getattr(image, "indirect_reference", None)
            cle = copie.idnum if copie is not None else None
            if cle in vues:
                continue
            if cle is not None:
                vues.add(cle)
            try:
                img = image.image
                if img is None or img.mode not in ("RGB", "L"):
                    continue          # transparence ou couleurs spéciales : on n'y touche pas
                finesse = ppp.get(num or -1)
                if finesse and finesse > PPP_MAX * 1.1:
                    k = PPP_MAX / finesse
                    img = img.resize((max(1, round(img.width * k)), max(1, round(img.height * k))))
                image.replace(img, quality=QUALITE)
            except Exception:         # image d'un type que pypdf ne sait pas réécrire : on la laisse
                continue
        page.compress_content_streams(level=9)
    ecrit.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
    tampon = io.BytesIO()
    ecrit.write(tampon)
    donnees = tampon.getvalue()
    if len(donnees) < avant:
        pdf.write_bytes(donnees)
        return avant, len(donnees)
    return avant, avant


def principal(noms: list[str]) -> int:
    if not noms:
        print(__doc__)
        return 1
    for nom in noms:
        avant, apres = compresser(Path(nom))
        gain = 100 - round(100 * apres / avant) if avant else 0
        print(f"{nom} : {avant // 1024} Ko -> {apres // 1024} Ko ({gain} % de moins)")
    return 0


if __name__ == "__main__":
    sys.exit(principal(sys.argv[1:]))
