import type { StudioSectionId } from "../types/studio";

interface SubSectionHeaderProps {
  section: Exclude<StudioSectionId, "bunpo">;
}

export function SubSectionHeader({ section }: SubSectionHeaderProps) {
  if (section === "tango") {
    return (
      <div className="lj-section-head">
        <p className="lj-section-eyebrow">
          一歩ずつ、単語を極める · Choose Your Study Studio
        </p>
        <h1 className="lj-section-title">TANGO · 単語</h1>
      </div>
    );
  }

  return (
    <div className="lj-container" style={{ marginBottom: "1.5rem" }}>
      <div>
        <div
          style={{
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#D95B38",
          }}
        >
          {section === "dokkai" ? "読解 · Reading" : "聴解 · Listening"}
        </div>
        <h1 className="lj-font-condensed text-3xl font-bold tracking-wide text-white uppercase">
          {section === "dokkai"
            ? "DOKKAI STORIES · 読解"
            : "CHOUKAI LISTENING · 聴解"}
        </h1>
      </div>
    </div>
  );
}
