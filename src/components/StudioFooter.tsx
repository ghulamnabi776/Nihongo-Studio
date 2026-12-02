export function StudioFooter() {
  return (
    <footer
      style={{
        backgroundColor: "#0E131A",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "1.35rem 1.5rem",
      }}
    >
      <div
        className="lj-container flex flex-col items-center justify-between gap-2 text-xs sm:flex-row"
        style={{ color: "rgba(226,232,240,0.62)" }}
      >
        <span>
          Nihongo Studio · 日本語スタジオ — Bunpo · Tango · Dokkai · Choukai
        </span>
        <span className="tabular-nums">
          Select any pillar card above to open its studio
        </span>
      </div>
    </footer>
  );
}
