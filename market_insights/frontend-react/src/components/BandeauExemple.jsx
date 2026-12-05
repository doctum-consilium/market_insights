import { useEffect, useState } from "react";
import { getHealth } from "../services/api";

/**
 * Bandeau « Données d'exemple » : visible tant que le serveur n'interroge pas de sources
 * publiques en direct (réseau coupé) ou que la macro vient du jeu d'exemple.
 * Sans réponse du serveur, on n'affirme rien.
 */
export function BandeauExemple({ macro }) {
  const [reseauActif, setReseauActif] = useState(null);

  useEffect(() => {
    getHealth()
      .then((sante) => setReseauActif(Boolean(sante.network_enabled)))
      .catch(() => setReseauActif(null));
  }, []);

  const macroExemple = macro?.source === "sample";
  if (reseauActif !== false && !macroExemple) return null;

  return (
    <div className="bandeau-exemple" role="note">
      <strong>Données d&rsquo;exemple</strong>
      <span>
        Les cours, indicateurs macro et analyses affichés ici illustrent le fonctionnement de
        l&rsquo;outil : ils ne sont pas des données de marché en direct et ne constituent pas un conseil
        en investissement.
      </span>
    </div>
  );
}
