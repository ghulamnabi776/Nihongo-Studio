import { Download, Smartphone, X } from "lucide-react";
import { useState } from "react";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        title="Install Offline App"
        aria-label="Install Nihongo Studio Offline App"
        className={
          compact
            ? "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-2.5 text-xs font-semibold text-[#6D28D9] transition-colors hover:bg-[#7C3AED]/25 whitespace-nowrap dark:border-[#A78BFA]/45 dark:bg-[#7C3AED]/25 dark:text-[#DDD6FE]"
            : "lj-drawer-card flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors"
        }
      >
        <span className="inline-flex items-center gap-1.5">
          <Download className="h-3.5 w-3.5 shrink-0" />
          <span>{compact ? "Install" : "Install Offline App"}</span>
        </span>
        {!compact && <span className="text-[11px] opacity-70">PWA ›</span>}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          title="Install on iPhone / iPad"
          aria-label="Install on iPhone or iPad"
          className={
            compact
              ? "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--lj-border)] bg-[var(--lj-inset)] px-2.5 text-xs font-semibold text-[var(--lj-text)] transition-colors hover:border-[var(--lj-accent)] whitespace-nowrap"
              : "lj-drawer-card flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors"
          }
        >
          <span className="inline-flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5 shrink-0" />
            <span>{compact ? "Install" : "Install on iOS"}</span>
          </span>
          {!compact && <span className="text-[11px] opacity-70">Guide ›</span>}
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#090018]/65 p-4 backdrop-blur-xs"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#0F172A] shadow-2xl dark:border-[#34176E] dark:bg-[#1A0640] dark:text-[#F5F3FF]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="ios-install-title"
                  className="text-base font-bold"
                >
                  Install on iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close guide"
                  className="cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:text-violet-200 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-violet-200/85">
                1. Tap the <strong>Share</strong> button in the Safari toolbar.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
                <br />
                3. Launch anytime from your home screen with full offline
                stories, grammar, flashcards &amp; kanji.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full cursor-pointer rounded-xl bg-[#6D28D9] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
