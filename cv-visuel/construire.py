"""CV visuel (FR et EN) : en-tête bleu nuit, corps sur fond blanc.

Les textes viennent de job-bot/cv.yaml et cv_en.yaml, les projets de projects-data.js.
  python cv-visuel/construire.py          écrit les pages HTML à la racine du dépôt
  python cv-visuel/construire.py --pdf    … et les PDF (impression Chromium)
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

DEPOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(DEPOT / "job-bot"))

import yaml  # noqa: E402
from jinja2 import Environment, FileSystemLoader, select_autoescape  # noqa: E402

from jobbot import experience  # noqa: E402

T = {
    "fr": dict(cv="CV", parcours="Parcours", outils="Boîte à outils", formation="Formation", langues="Langues",
               parcours_suite="Parcours, suite", projets_a="Des projets qui vivent en", projets_b="production.",
               suite_a="Sites, jeux et", suite_b="applications métier.", fin_a="On construit quelque chose",
               fin_b="ensemble ?", tel="Téléphone",
               fin_texte="Je comprends le besoin, je dessine l'interface, j'écris le back-end et je mets en ligne."),
    "en": dict(cv="Résumé", parcours="Experience", outils="Toolbox", formation="Education", langues="Languages",
               parcours_suite="Experience, continued", projets_a="Projects that live in", projets_b="production.",
               suite_a="Websites, games and", suite_b="business apps.", fin_a="Shall we build something",
               fin_b="together?", tel="Phone",
               fin_texte="I understand the need, design the interface, write the back end and ship it."),
}
PUCES = {"bigfive": 4, "wedev": 3, "adonai": 3, "cifide": 3, "cerap": 3}
SORTIES = {"fr": "CV_visuel_Jean_Luc_Houedanou_FR", "en": "CV_visuel_Jean_Luc_Houedanou_EN"}


def sans_cadratin(texte: str) -> str:
    return texte.replace(" — ", " : ").replace("—", ":")


def court(url: str) -> str:
    return url.replace("https://", "").replace("http://", "").replace("www.", "").rstrip("/")


def projets(langue: str) -> list[dict]:
    js = (DEPOT / "projects-data.js").read_text(encoding="utf-8")
    brut = json.loads(subprocess.check_output(
        ["node", "-e", "global.window={};" + js + ";process.stdout.write(JSON.stringify(window.PORTFOLIO_PROJECTS))"]))
    en = langue == "en"
    return [dict(titre=sans_cadratin(p["title"]), url=p["url"], lien=court(p["url"]).split("/")[0], thumb=p["thumb"],
                 description=sans_cadratin(p.get("descriptionEn") if en and p.get("descriptionEn") else p["description"]),
                 technos=", ".join(p["technologies"][:3]))
            for p in brut if p.get("thumb")]


def page(langue: str) -> str:
    d = experience.completer(yaml.safe_load(
        (DEPOT / "job-bot" / ("cv_en.yaml" if langue == "en" else "cv.yaml")).read_text(encoding="utf-8")))
    ident = d["identite"]
    env = Environment(loader=FileSystemLoader(Path(__file__).parent), autoescape=select_autoescape(["html"]))
    return env.get_template("gabarit.html").render(
        langue=langue, t=T[langue], id=ident, photo="job-bot/photo.jpg",
        portfolio=court(ident["portfolio"]), github=court(ident["github"]), blog=court(ident["blog"]),
        resume=" ".join(d["resume"].split()),
        experiences=[{**e, "puces": e["realisations"][:PUCES.get(e["id"], 2)]} for e in d["experiences"]],
        competences=[dict(categorie=c["categorie"], noms=", ".join(sans_cadratin(i["nom"]) for i in c["items"]))
                     for c in d["competences"]],
        formation=d.get("formation", [])[:3], langues=d.get("langues", []),
        anterieures=[sans_cadratin(a) for a in d.get("experiences_anterieures", [])], projets=projets(langue))


def main() -> None:
    paires = []
    for langue, nom in SORTIES.items():
        (DEPOT / f"{nom}.html").write_text(page(langue), encoding="utf-8")
        print("écrit", f"{nom}.html")
        paires += [f"{nom}.html", f"{nom}.pdf"]
    if "--pdf" in sys.argv:
        subprocess.run(["node", str(DEPOT / "job-bot" / "outils" / "imprimer.js"), *paires], cwd=DEPOT, check=True)
        print("PDF", ", ".join(paires[1::2]))


if __name__ == "__main__":
    main()
