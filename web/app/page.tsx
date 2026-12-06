export default function Home() {
  return (
    <section
      data-testid="home"
      style={{
        minHeight: "calc(100vh - 8rem)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        textAlign: "center",
        padding: "2rem",
        background: "#0a0a0a",
        color: "#fff",
      }}
    >
      <h1 style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
        BOX 2 FIT
      </h1>
      <p style={{ opacity: 0.7, maxWidth: "42ch" }}>
        New site in progress &mdash; rebuilt on Next.js + Vercel.
      </p>
    </section>
  );
}
