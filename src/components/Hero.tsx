import { FC } from "react";

export const Hero: FC = () => {
  return (
    <section
      style={{
        maxWidth: "var(--maxw)",
        margin: "0 auto",
        padding: "var(--space-6)",
        background: "var(--color-surface)",
        borderRadius: "var(--radius-xl)",
      }}
    >
      <h1 style={{ fontSize: 36, lineHeight: "44px", margin: 0 }}>
        Projekt X — Dashboard
      </h1>
      <p style={{ opacity: 0.8, marginTop: "var(--space-3)" }}>
        Erstes Slice aus dem Figma-Design. Tokens sind aktiv.
      </p>
      <div style={{ marginTop: "var(--space-4)" }}>
        <button
          style={{
            padding: "10px 16px",
            borderRadius: 12,
            background: "var(--color-accent)",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Los geht’s
        </button>
      </div>
    </section>
  );
};
