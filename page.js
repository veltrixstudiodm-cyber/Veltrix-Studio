export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(to bottom right, #111827, #000000)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "20px"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
        Veltrix Studio Edits
      </h1>

      <p style={{ color: "#9CA3AF", maxWidth: "500px", marginBottom: "30px" }}>
        Professional Video & Photo Editing Services. 
        Cinematic edits, gaming edits, reels, thumbnails, and more.
      </p>

      <a
        href="https://www.fiverr.com/veltrix_studios"

        target="_blank"
        rel="noopener noreferrer"
        style={{
          backgroundColor: "#22c55e",
          padding: "12px 24px",
          borderRadius: "12px",
          color: "black",
          fontWeight: "bold",
          textDecoration: "none"
        }}
      >
        Order Now on Fiverr
      </a>

      <p style={{ marginTop: "40px", fontSize: "0.9rem", color: "#6B7280" }}>
        © {new Date().getFullYear()} Bhabani Edits. All Rights Reserved.
      </p>
    </main>
  );
}
