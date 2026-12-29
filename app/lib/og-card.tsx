// Arte das imagens de compartilhamento (1200x630), usada pelas rotas opengraph-image.
export const ogSize = { width: 1200, height: 630 };

export function OgCard({ eyebrow, title, subtitle, chips }: { eyebrow: string; title: string; subtitle: string; chips: string[] }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "linear-gradient(135deg, #090b0f 0%, #0f1626 60%, #13234a 100%)",
        color: "#e8ecf4",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#4f8cff" }}>
        <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#3ccf91" }} />
        {eyebrow}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 34, color: "#9aa4b8", lineHeight: 1.3 }}>{subtitle}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", maxWidth: 820 }}>
          {chips.slice(0, 5).map((c) => (
            <div
              key={c}
              style={{ display: "flex", border: "1px solid #2a3346", borderRadius: 999, padding: "8px 20px", fontSize: 24, color: "#c3cad8" }}
            >
              {c}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#e8ecf4" }}>antonio.junior</div>
      </div>
    </div>
  );
}
