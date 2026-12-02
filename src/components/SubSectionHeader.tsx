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
          className="text-xs font-semibold tracking-[0.14em] text-[#B9382C] uppercase dark:text-[#E6B85C]"
        >
          {section === "dokkai"
            ? "読解 · Graded Reading N5–N3"
            : "聴解 · N5–N3 Listening Lab (~1 min tracks)"}
        </div>
        <h1 className="lj-font-condensed mt-1 text-3xl font-bold tracking-wide text-[#1F1A17] uppercase dark:text-[#F4EFE6]">
          {section === "dokkai"
            ? "DOKKAI STORIES · 読解"
            : "CHOUKAI LISTENING · 聴解"}
        </h1>
      </div>
    </div>
  );
}
