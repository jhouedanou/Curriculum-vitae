"""Fabrique le CV visuel (style du portfolio, sombre et clair) et le CV ATS, en français et en anglais.

  python job-bot/outils/cv_visuel.py [--html dossier]

Sources : cv.yaml, cv_en.yaml, cv_visuel.yaml et projects-data.js. Sortie : six PDF à la racine du dépôt.
Outils : pyyaml, jinja2, Node et Playwright (NODE_PATH doit mener à Playwright). pypdf et Pillow allègent les PDF.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import yaml
from jinja2 import Environment, FileSystemLoader

DEPOT = Path(__file__).resolve().parents[2]
BOT = DEPOT / "job-bot"
sys.path.insert(0, str(BOT))

from jobbot import ats, experience  # noqa: E402

TEXTES = {
    "fr": dict(faits=[("17+", "projets web lancés"), ("95 %", "de clients satisfaits"), ("8", "serveurs Linux gérés"), ("2", "langues : français et anglais")],
               parcours=("Mon", "parcours"), competences="Compétences", formation="Formation",
               projets=("Huit projets", "choisis"), autres=("D'autres sites, jeux", "et applications"),
               avant=("Avant", "2013"), contact=("Vous avez", "un projet ?")),
    "en": dict(faits=[("17+", "web projects launched"), ("95%", "client satisfaction"), ("8", "Linux servers managed"), ("2", "languages: French and English")],
               parcours=("Work", "experience"), competences="Skills", formation="Education",
               projets=("Eight selected", "projects"), autres=("More websites, games", "and apps"),
               avant=("Before", "2013"), contact=("Do you have", "a project?")),
}
SORTIES = {("fr", False): "CV_visuel_Jean_Luc_Houedanou_FR", ("fr", True): "CV_visuel_Jean_Luc_Houedanou_FR_clair",
           ("en", False): "CV_visuel_Jean_Luc_Houedanou_EN", ("en", True): "CV_visuel_Jean_Luc_Houedanou_EN_light"}


def domaine(url: str) -> str:
    return re.sub(r"^https?://(www\.)?", "", url).split("/")[0]


def sans_cadratin(x):
    """« A — B » devient « A - B » : pas de tiret cadratin dans les CV."""
    if isinstance(x, str):
        return x.replace(" — ", " - ")
    if isinstance(x, list):
        return [sans_cadratin(v) for v in x]
    return {k: sans_cadratin(v) for k, v in x.items()} if isinstance(x, dict) else x


def espaces(texte: str) -> str:
    """Espaces insécables : un « % », un « ; » ou une date ne passe pas seul à la ligne."""
    texte = re.sub(r" (?=[%;:?!](?:\s|<|$))", "\u00a0", texte)
    return re.sub(r"(?<=\d) – (?=\d)", "\u00a0–\u00a0", texte)


# Étiquettes du site qui ne sont pas des technologies : elles n'ont pas leur place ici.
HORS_TECHNO = {"Abonnements", "Recherche par filtres", "Rapport PDF", "Espace apprenant", "E-learning", "Application mobile"}


def lire(nom: str) -> dict:
    return yaml.safe_load((BOT / nom).read_text(encoding="utf-8"))


def projets_du_site() -> dict[int, dict]:
    js = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.PORTFOLIO_PROJECTS))"
    r = subprocess.run(["node", "-e", js, str(DEPOT / "projects-data.js")], capture_output=True, text=True, check=True)
    return {p["id"]: p for p in json.loads(r.stdout)}


def pages() -> dict[str, str]:
    """Nom du PDF (sans extension) -> HTML."""
    env = Environment(loader=FileSystemLoader(BOT / "templates"), autoescape=True)
    env.filters["domaine"] = domaine
    choix, site, res = lire("cv_visuel.yaml"), projets_du_site(), {}
    for langue, fichier in (("fr", "cv.yaml"), ("en", "cv_en.yaml")):
        d = sans_cadratin(experience.completer(lire(fichier)))
        en = langue == "en"

        def carte(p: dict, nom: str, texte: str) -> dict:
            return dict(nom=nom, texte=texte, url=p["url"], technos=", ".join([x for x in p["technologies"] if x not in HORS_TECHNO][:4]),
                        image=(DEPOT / p["thumb"]).as_uri())

        vedettes = [carte(p, re.split(r" [—-] ", p["title"])[0], p["descriptionEn" if en else "description"])
                    for p in (site[i] for i in choix["vedettes"])]
        autres = [carte(site[a["id"]], a["nom"][en], a[langue]) for a in choix["autres"]]
        for clair in (False, True):
            res[SORTIES[langue, clair]] = espaces(env.get_template("cv_visuel.html").render(
                l=langue, d=d, t=TEXTES[langue], clair=clair, vedettes=vedettes, autres=autres,
                photo=(BOT / "photo.jpg").as_uri(), polices=(BOT / "polices").as_uri()))
        projets = {p["id"]: p for p in d["projets"]}
        html = env.get_template("cv_ats.html").render(
            langue=langue, t=ats.TITRES[langue], id=d["identite"], titre=d["identite"]["titre"],
            coordonnees=ats.coordonnees(d["identite"], langue), resume=d["resume"],
            competences=[c["nom"] for cat in d["competences"] for c in cat["items"]],
            experiences=[{**e, "puces": e["realisations"]} for e in d["experiences"]],
            anterieures=d["experiences_anterieures"], projets=[projets[i] for i in choix["ats"]],
            formation=d["formation"], langues=d["langues"])
        res[f"CV_ATS_Jean_Luc_Houedanou_{langue.upper()}"] = sans_cadratin(html)
    return res


def main() -> None:
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--html", help="garder les pages HTML dans ce dossier")
    html = a.parse_args().html
    with tempfile.TemporaryDirectory() as tmp:
        dossier = Path(html or tmp)
        dossier.mkdir(parents=True, exist_ok=True)
        paires, sorties = [], []
        for nom, contenu in pages().items():
            (dossier / f"{nom}.html").write_text(contenu, encoding="utf-8")
            sorties.append(DEPOT / f"{nom}.pdf")
            paires += [str(dossier / f"{nom}.html"), str(sorties[-1])]
        subprocess.run(["node", str(BOT / "outils" / "imprimer.js"), *paires], check=True)
    try:
        from compresser_pdf import compresser
        for s in sorties:
            compresser(s)
    except ImportError:
        print("pypdf ou Pillow absent : PDF non allégés")
    for s in sorties:
        print(s.name, s.stat().st_size // 1024, "Ko")


if __name__ == "__main__":
    main()
