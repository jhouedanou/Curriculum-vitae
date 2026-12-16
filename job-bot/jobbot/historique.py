"""Candidatures envoyées avant le bot (ou hors du bot) : on les ajoute au suivi.

Le fichier historique.yaml reste sur cet ordinateur (.gitignore) : il contient la liste
des entreprises contactées. Modèle : historique.exemple.yaml.
"""
from __future__ import annotations

import re
from datetime import date
from pathlib import Path
from typing import Optional

import yaml

from .config import RACINE
from .db import STATUTS, Base
from .models import Offre
from .sources.base import normaliser

FICHIER = RACINE / "historique.yaml"
SOURCE = "historique"


def _cle(entreprise: str, poste: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", normaliser(f"{entreprise} {poste}")).strip("-")[:120]


def _jour(valeur) -> Optional[str]:
    if not valeur:
        return None
    if isinstance(valeur, date):
        return valeur.isoformat()
    return date.fromisoformat(str(valeur)).isoformat()


def lire(chemin: Path = FICHIER) -> list[dict]:
    if not chemin.exists():
        raise SystemExit(f"Fichier introuvable : {chemin}\nCopie historique.exemple.yaml en historique.yaml.")
    donnees = yaml.safe_load(chemin.read_text(encoding="utf-8")) or {}
    return donnees.get("candidatures") or []


def importer(db: Base, lignes: list[dict]) -> tuple[int, int]:
    """Ajoute chaque candidature au suivi. Renvoie (ajoutées, mises à jour).

    Relancer la commande ne crée pas de doublon. Un statut changé dans l'interface est gardé,
    sauf si le fichier donne un résultat (entretien, refus, ignore).
    """
    ajoutees = maj = 0
    for i, c in enumerate(lignes, 1):
        entreprise = str(c.get("entreprise") or "").strip()
        poste = str(c.get("poste") or "").strip()
        if not entreprise or not poste:
            raise SystemExit(f"Ligne {i} : « entreprise » et « poste » sont obligatoires.")
        envoye = _jour(c.get("date"))
        if not envoye:
            raise SystemExit(f"Ligne {i} ({entreprise}) : « date » manque (format 2026-12-15).")
        statut = c.get("statut") or "envoye"
        if statut not in STATUTS:
            raise SystemExit(f"Ligne {i} ({entreprise}) : statut inconnu « {statut} ».")
        relance = _jour(c.get("relance"))
        canal = c.get("canal") or ""
        texte = [f"Candidature envoyée le {envoye}" + (f" ({canal})" if canal else "") + "."]
        if c.get("type") == "spontanee":
            texte.append("Candidature spontanée.")
        if c.get("remarque"):
            texte.append(str(c["remarque"]))
        o = Offre(source=SOURCE, ref=_cle(entreprise, poste), titre=poste, url=c.get("lien") or "",
                  entreprise=entreprise, lieu=c.get("lieu") or "", publie_le=envoye, description="\n".join(texte))

        # filtre_ok=0 : ces offres ne partent jamais à la notation (pas de coût API).
        nouveau = db.ajouter(o, filtre_ok=False)
        offre_id = nouveau or db.cx.execute(
            "SELECT id FROM offres WHERE source=? AND ref=?", (SOURCE, o.ref)).fetchone()["id"]
        with db.cx:
            db.cx.execute(
                "UPDATE offres SET titre=?, url=?, entreprise=?, lieu=?, description=? WHERE id=?",
                (o.titre, o.url, o.entreprise, o.lieu, o.description, offre_id))
            db.cx.execute(
                """INSERT INTO suivi (offre_id, statut, maj_le, envoye_le, relance_le) VALUES (?,?,?,?,?)
                   ON CONFLICT(offre_id) DO UPDATE SET
                     statut = CASE WHEN excluded.statut != 'envoye' THEN excluded.statut ELSE suivi.statut END,
                     envoye_le = excluded.envoye_le,
                     relance_le = COALESCE(suivi.relance_le, excluded.relance_le)""",
                (offre_id, statut, envoye, envoye, relance))
        if nouveau:
            ajoutees += 1
        else:
            maj += 1
    return ajoutees, maj
