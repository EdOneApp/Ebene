"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          background: "#171412",
          color: "#efe8da",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <p style={{ letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.75rem", color: "#c8b183" }}>
          Erreur critique
        </p>
        <h1 style={{ fontSize: "2rem", margin: 0 }}>Le site n&apos;a pas pu se charger</h1>
        <p style={{ maxWidth: "32rem", color: "#8e8f8b" }}>
          Une erreur générale a interrompu l&apos;affichage. Vous pouvez réessayer ; si cela persiste, revenez un
          peu plus tard.
        </p>
        <button
          onClick={() => reset()}
          style={{
            borderRadius: "999px",
            background: "#b4472b",
            color: "#efe8da",
            border: "none",
            padding: "0.75rem 1.5rem",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            cursor: "pointer",
          }}
        >
          Réessayer
        </button>
      </body>
    </html>
  );
}
