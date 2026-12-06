import Link from "next/link";

export default function NotFound() {
  return (
    <section
      data-testid="not-found"
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: 800 }}>Page not found</h1>
      <p style={{ opacity: 0.8 }}>
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
      </p>
      <Link href="/" style={{ textDecoration: "underline", fontWeight: 600 }}>
        Back to Box 2 Fit
      </Link>
    </section>
  );
}
