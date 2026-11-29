import { useEffect, useState } from "react";

type ApiStatus = "checking" | "online" | "offline";

const modules = [
  {
    number: "01",
    title: "Projets et initiatives",
    description: "Dépôt, analyse et suivi des projets économiques, sociaux et collaboratifs."
  },
  {
    number: "02",
    title: "Cellules locales",
    description: "Repérage territorial, vérification locale et recommandations sans décision financière finale."
  },
  {
    number: "03",
    title: "Commission centrale",
    description: "Évaluation professionnelle, décisions financières et contrôle des étapes."
  },
  {
    number: "04",
    title: "Experts et accompagnement",
    description: "Missions attribuées, compétences vérifiées, formation, mentorat et suivi."
  },
  {
    number: "05",
    title: "Solidarité confidentielle",
    description: "Dossiers sociaux à accès restreint, sans mise en relation directe avec les donateurs."
  },
  {
    number: "06",
    title: "Financements séparés",
    description: "Parcours distincts pour les dons et pour les investissements, activés après validations requises."
  }
];

export default function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/v1/healthz", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API non disponible");
        return response.json() as Promise<{ status?: string }>;
      })
      .then((payload) => setApiStatus(payload.status === "ok" ? "online" : "offline"))
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setApiStatus("offline");
      });

    return () => controller.abort();
  }, []);

  const statusText = {
    checking: "Vérification…",
    online: "API disponible",
    offline: "API non joignable"
  }[apiStatus];

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark" aria-hidden="true">M</div>
        <div>
          <p className="eyebrow">Plateforme de coordination et d'impact</p>
          <h1>MASJIDCOM</h1>
        </div>
        <span className={`api-status ${apiStatus}`}>
          <span className="status-dot" /> {statusText}
        </span>
      </header>

      <section className="hero">
        <p className="hero-kicker">Socle technique · Version 0.1</p>
        <h2>Relier les initiatives, organiser l'accompagnement et sécuriser les décisions.</h2>
        <p className="hero-copy">
          MASJIDCOM prépare un écosystème où les mosquées et cellules locales identifient les besoins,
          où les experts accompagnent les projets et où la commission centrale conserve la décision
          financière finale.
        </p>
        <div className="principles">
          <span>Confidentialité des bénéficiaires</span>
          <span>Décision financière centralisée</span>
          <span>Dons séparés des investissements</span>
        </div>
      </section>

      <section className="modules-section" aria-labelledby="modules-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Architecture fonctionnelle</p>
            <h2 id="modules-title">Les modules prévus</h2>
          </div>
          <p className="section-note">Présentation indicative — les fonctions métier ne sont pas encore activées.</p>
        </div>
        <div className="module-grid">
          {modules.map((module) => (
            <article className="module-card" key={module.number}>
              <span className="module-number">{module.number}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>MASJIDCOM · Environnement de développement</span>
        <span>Aucune transaction financière réelle n'est activée.</span>
      </footer>
    </main>
  );
}
