import {
  ChevronLeft,
  Download,
  Menu,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { SoundStatusIcon } from "./SoundStatusIcon";

export interface StudioNavItem {
  id: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

interface StudioHeaderProps {
  mode: "home" | "sub";
  navItems: StudioNavItem[];
  uiMuted: boolean;
  onOpenMenu: () => void;
  onOpenSettings: () => void;
  onOpenDownload: () => void;
  onToggleAudio: () => void;
  onBrandClick?: () => void;
  onOpenSearch?: () => void;
  onBackToCards?: () => void;
}

export function StudioHeader({
  mode,
  navItems,
  uiMuted,
  onOpenMenu,
  onOpenSettings,
  onOpenDownload,
  onToggleAudio,
  onBrandClick,
  onOpenSearch,
  onBackToCards,
}: StudioHeaderProps) {
  const mobileKeyPrefix = mode === "sub" ? "sub-m-" : "m-";

  return (
    <header className="lj-topbar">
      <div className="lj-topbar-inner">
        <div
          className={`flex items-center shrink-0 ${mode === "home" ? "gap-2.5" : "gap-2"}`}
        >
          <button
            type="button"
            onClick={onOpenMenu}
            className="lj-icon-btn"
            aria-label="Open menu and settings"
            title="Menu & Settings"
          >
            <Menu className="h-4 w-4" />
          </button>

          {mode === "home" ? (
            <button
              type="button"
              onClick={onBrandClick}
              className="lj-brand-btn"
            >
              <span className="lj-brand-seal" aria-hidden="true" />
              <span>NIHONGO</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackToCards}
              className="lj-tab-btn"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back to Cards</span>
            </button>
          )}
        </div>

        <nav
          className="lj-nav"
          aria-label={
            mode === "home"
              ? "Primary Japanese Learning Navigation"
              : "Studio Section Navigation"
          }
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`lj-nav-link ${item.isActive ? "lj-nav-link--active" : ""}`}
            >
              {item.label}
              <span
                className="lj-nav-line"
                style={{
                  opacity: item.isActive ? 1 : 0,
                  transform: item.isActive ? "scaleX(1)" : "scaleX(0)",
                }}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-audio-toggle="true"
            onClick={onToggleAudio}
            className="lj-icon-btn"
            aria-label={uiMuted ? "Enable UI sound" : "Mute UI sound"}
            title={uiMuted ? "Sound Off" : "Sound On"}
          >
            <SoundStatusIcon muted={uiMuted} />
          </button>

          {mode === "home" && onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className="lj-icon-btn"
              aria-label="Quick search grammar & vocabulary"
              title="Search Japanese"
            >
              <Search className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSettings}
            className="lj-icon-btn"
            aria-label={
              mode === "home" ? "Open studio settings" : "Settings"
            }
            title="Settings"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenDownload}
            className="lj-icon-btn"
            aria-label={mode === "home" ? "Export study pack" : "Download"}
            title="Download"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="lj-mobile-nav no-scrollbar">
        {navItems.map((item) => (
          <button
            key={`${mobileKeyPrefix}${item.id}`}
            type="button"
            onClick={item.onClick}
            className={`lj-nav-link ${item.isActive ? "lj-nav-link--active" : ""}`}
          >
            {item.label}
            <span
              className="lj-nav-line"
              style={{
                opacity: item.isActive ? 1 : 0,
                transform: item.isActive ? "scaleX(1)" : "scaleX(0)",
              }}
            />
          </button>
        ))}
      </div>
    </header>
  );
}
