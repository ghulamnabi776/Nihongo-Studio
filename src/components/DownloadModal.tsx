import {
  BookOpen,
  CircleCheck,
  CodeXml,
  Download,
  FileCode2,
  FileJson,
  FileText,
  LoaderCircle,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { EnrichedGrammarRule } from "../types/grammar";
import type { StudyProgress } from "../types/progress";
import type { ChoukaiTrack, DokkaiPassage } from "../types/studio";
import {
  downloadOfflineInteractiveHtmlApp,
  downloadOfflineStudyBook,
  downloadProgramPackageZip,
  downloadStudyBackupJson,
  parseAndRestoreBackupJson,
} from "../utils/exportProgram";

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  rules: EnrichedGrammarRule[];
  passages: DokkaiPassage[];
  tracks: ChoukaiTrack[];
  progress: StudyProgress;
  selectedPracticeRuleIds: string[];
  isDark: boolean;
  onRestoredBackup: (
    nextProgress: StudyProgress,
    nextSelectedIds: string[]
  ) => void;
}

export function DownloadModal({
  isOpen,
  onClose,
  rules,
  passages,
  tracks,
  progress,
  selectedPracticeRuleIds,
  isDark,
  onRestoredBackup,
}: DownloadModalProps) {
  const [downloadingOfflineHtml, setDownloadingOfflineHtml] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedRules = rules.filter((r) =>
    selectedPracticeRuleIds.includes(r.id)
  );

  const handleDownloadOfflineHtmlApp = async () => {
    setDownloadingOfflineHtml(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const msg = await downloadOfflineInteractiveHtmlApp({
        rules,
        passages,
        tracks,
        progress,
        selectedPracticeRuleIds,
        isDark,
      });
      setStatusMessage(msg);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Export failed. Please try again."
      );
    } finally {
      setDownloadingOfflineHtml(false);
    }
  };

  const handleDownloadProgramZip = async () => {
    setDownloadingZip(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const msg = await downloadProgramPackageZip(
        rules,
        passages,
        tracks,
        progress,
        selectedPracticeRuleIds,
        isDark
      );
      setStatusMessage(msg);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Download failed. Please try again."
      );
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleDownloadOfflineBook = () => {
    setErrorMessage(null);
    downloadOfflineStudyBook(rules);
    setStatusMessage(
      "Offline Grammar Book downloaded (bunpou-studio-grammar-book.html)."
    );
  };

  const handleDownloadMyPractice = () => {
    if (selectedRules.length === 0) return;
    setErrorMessage(null);
    downloadOfflineStudyBook(
      selectedRules,
      "Bunpou Studio — My Practice Selected Rules",
      "bunpou-studio-my-practice.html"
    );
    setStatusMessage(
      `My Practice study guide downloaded (${selectedRules.length} rules).`
    );
  };

  const handleDownloadJson = () => {
    setErrorMessage(null);
    downloadStudyBackupJson(rules, progress, selectedPracticeRuleIds);
    setStatusMessage(
      "Complete grammar data & progress backup downloaded (.json)."
    );
  };

  const handleRestoreBackupFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const text = await file.text();
      const restored = parseAndRestoreBackupJson(text);
      onRestoredBackup(restored.progress, restored.selectedPracticeRuleIds);
      setStatusMessage(
        `Backup restored (${restored.progress.masteredIds.length} mastered, ${restored.selectedPracticeRuleIds.length} in My Practice).`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Could not read backup JSON file."
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/50 p-4 backdrop-blur-xs dark:bg-[#080C15]/75"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-2xl border border-[#DFD3BE] bg-[#FAF4E8] shadow-2xl dark:border-[#28354F] dark:bg-[#172033]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6DAC5] bg-[#F5EDE0] px-6 py-4 dark:border-[#28354F] dark:bg-[#131B2C]">
          <div>
            <p className="text-xs font-medium text-[#5E5245] dark:text-[#B4C0D4]">
              Export &amp; Offline Browser Use
            </p>
            <h2
              id="download-modal-title"
              className="mt-0.5 font-[var(--font-display)] text-xl font-semibold text-[#1F1A17] dark:text-[#F4EFE6]"
            >
              Download Program &amp; Offline HTML
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-xl border border-[#D5C7B0] bg-[#FCF8F0] text-[#5E5245] hover:text-[#1F1A17] dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#B4C0D4] dark:hover:text-[#F4EFE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 p-6">
          <div className="flex flex-col gap-3 rounded-xl border border-[#1D3557]/30 bg-[#1D3557]/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#E6B85C]/35 dark:bg-[#E6B85C]/[0.06]">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1D3557]/25 bg-[#1D3557]/10 text-[#1D3557] dark:border-[#E6B85C]/35 dark:bg-[#E6B85C]/15 dark:text-[#E6B85C]">
                <FileCode2 className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                  Full Offline Interactive App (.html)
                </div>
                <p className="mt-0.5 text-xs text-[#5E5245] dark:text-[#B4C0D4]">
                  Single self-contained HTML file with all {rules.length} rules,
                  Quiz, Flashcards, Dokkai &amp; Choukai for offline browsers.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={downloadingOfflineHtml}
              onClick={handleDownloadOfflineHtmlApp}
              className="accent-primary-btn cursor-pointer inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold shadow-xs transition-colors disabled:cursor-wait disabled:opacity-60 whitespace-nowrap"
            >
              {downloadingOfflineHtml ? (
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>
                {downloadingOfflineHtml ? "Saving..." : "Download HTML"}
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#DFD3BE] bg-[#FCF8F0] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#28354F] dark:bg-[#131B2C]">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#B9382C]/20 bg-[#B9382C]/10 text-[#B9382C] dark:border-[#E86F68]/30 dark:bg-[#E86F68]/15 dark:text-[#E86F68]">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                  Printable Grammar Book (.html)
                </div>
                <p className="mt-0.5 text-xs text-[#5E5245] dark:text-[#B4C0D4]">
                  Clean readable document of all {rules.length} N5 &amp; N4
                  rules with English, Urdu, Sindhi &amp; examples.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadOfflineBook}
              className="cursor-pointer inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D5C7B0] bg-[#FAF4E8] px-4 text-xs font-medium text-[#1F1A17] transition-colors hover:bg-[#EFE5D3] whitespace-nowrap dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#F4EFE6] dark:hover:bg-[#26334E]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save Book</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#DFD3BE] bg-[#FCF8F0] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#28354F] dark:bg-[#131B2C]">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1D3557]/20 bg-[#1D3557]/10 text-[#1D3557] dark:border-[#7AA7F9]/30 dark:bg-[#7AA7F9]/15 dark:text-[#7AA7F9]">
                <CodeXml className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                  Complete Categorized Package (.zip)
                </div>
                <p className="mt-0.5 text-xs text-[#5E5245] dark:text-[#B4C0D4]">
                  Categorized index.html, css/studio.css, js/studio.js plus
                  Bunpo, KanjiKaku, Core 2000, Grammar Book &amp; JSON backup.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={downloadingZip}
              onClick={handleDownloadProgramZip}
              className="cursor-pointer inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D5C7B0] bg-[#FAF4E8] px-4 text-xs font-medium text-[#1F1A17] transition-colors hover:bg-[#EFE5D3] disabled:cursor-wait disabled:opacity-60 whitespace-nowrap dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#F4EFE6] dark:hover:bg-[#26334E]"
            >
              {downloadingZip ? (
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>{downloadingZip ? "Packaging..." : "Download ZIP"}</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#DFD3BE] bg-[#FCF8F0] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#28354F] dark:bg-[#131B2C]">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#2A6B4E]/20 bg-[#2A6B4E]/10 text-[#2A6B4E] dark:border-[#4CC38A]/30 dark:bg-[#4CC38A]/15 dark:text-[#4CC38A]">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                  My Practice Selected Rules ({selectedRules.length})
                </div>
                <p className="mt-0.5 text-xs text-[#5E5245] dark:text-[#B4C0D4]">
                  {selectedRules.length > 0
                    ? "Save only the grammar rules you added to My Practice for offline study."
                    : "Add rules to My Practice inside Bunpo Studio to export a custom study sheet."}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={selectedRules.length === 0}
              onClick={handleDownloadMyPractice}
              className="cursor-pointer inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D5C7B0] bg-[#FAF4E8] px-4 text-xs font-medium text-[#1F1A17] transition-colors hover:bg-[#EFE5D3] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#F4EFE6] dark:hover:bg-[#26334E]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save Selected</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#DFD3BE] bg-[#FCF8F0] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#28354F] dark:bg-[#131B2C]">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8E5B13]/20 bg-[#F7ECD4] text-[#8E5B13] dark:border-[#E6B85C]/30 dark:bg-[#261E12] dark:text-[#E6B85C]">
                <FileJson className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                  Grammar Data &amp; Progress Backup (.json)
                </div>
                <p className="mt-0.5 text-xs text-[#5E5245] dark:text-[#B4C0D4]">
                  Export or restore rules, mastered items, bookmarks, and
                  practice picks.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="cursor-pointer inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D5C7B0] bg-[#FAF4E8] px-3.5 text-xs font-medium text-[#1F1A17] transition-colors hover:bg-[#EFE5D3] whitespace-nowrap dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#F4EFE6] dark:hover:bg-[#26334E]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D5C7B0] bg-[#FAF4E8] px-3.5 text-xs font-medium text-[#1F1A17] transition-colors hover:bg-[#EFE5D3] whitespace-nowrap dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#F4EFE6] dark:hover:bg-[#26334E]"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Restore</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleRestoreBackupFile}
                className="hidden"
              />
            </div>
          </div>

          {statusMessage && (
            <div className="flex items-center gap-2 rounded-xl border border-[#2A6B4E]/30 bg-[#2A6B4E]/10 px-3.5 py-2.5 text-xs font-medium text-[#2A6B4E] dark:border-[#4CC38A]/35 dark:bg-[#4CC38A]/10 dark:text-[#4CC38A]">
              <CircleCheck className="h-4 w-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="rounded-xl border border-[#B9382C]/30 bg-[#B9382C]/10 px-3.5 py-2.5 text-xs font-medium text-[#9B291F] dark:border-[#E86F68]/35 dark:bg-[#E86F68]/10 dark:text-[#E86F68]">
              {errorMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
