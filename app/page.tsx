export default function HomePage() {
  const FORM_URL =
    "https://docs.google.com/forms/d/e/1FAIpQLSf59uK_Uxzavsy8NSEQ8qwmzNd_GumVz4b6sqAM6PPvlardwA/viewform?usp=publish-editor";

  return (
    <main
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "56px 20px",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 20 }}>Flowbook</div>
        <div style={{ fontSize: 13, opacity: 0.7 }}>
          WhatsApp + Web profit tracker
        </div>
      </header>

      <section style={{ marginTop: 40 }}>
        <h1 style={{ fontSize: 40, lineHeight: 1.1, margin: 0 }}>
          Know exactly how much you made before you sleep.
        </h1>

        <p style={{ fontSize: 16, opacity: 0.8, marginTop: 14, maxWidth: 640 }}>
          Flowbook helps WhatsApp sellers log sales in seconds and see profit totals
          for today and this week. Simple entry on WhatsApp, clean control in your
          dashboard.
        </p>

        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 22,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <a
            href={FORM_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              padding: "12px 16px",
              borderRadius: 10,
              fontWeight: 700,
              textDecoration: "none",
              border: "1px solid #111",
              color: "#fff",
              background: "#111",
            }}
          >
            Join Early Access
          </a>

          <div style={{ fontSize: 13, opacity: 0.7 }}>
            Example WhatsApp log: <b>₦25,000 ₦18,000 dress</b>
          </div>
        </div>

        <ul style={{ marginTop: 22, paddingLeft: 18, opacity: 0.9, lineHeight: 1.6 }}>
          <li>Instant profit per sale + daily/weekly totals</li>
          <li>Supports commas and ₦ sign</li>
          <li>Edit mistakes in your web dashboard</li>
          <li>Built for Lagos sellers</li>
        </ul>

        <div style={{ marginTop: 26, fontSize: 13, opacity: 0.7, maxWidth: 700 }}>
          <b>How it works:</b> Save our WhatsApp number. Each time you make a sale,
          message: <b>SellingPrice CostPrice</b> (optional item tag). You’ll get an
          instant reply with profit + totals.
        </div>
      </section>

      <footer style={{ marginTop: 56, fontSize: 12, opacity: 0.6 }}>
        © {new Date().getFullYear()} Flowbook
      </footer>
    </main>
  );
}