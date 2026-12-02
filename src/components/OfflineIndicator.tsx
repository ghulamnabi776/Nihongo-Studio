import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl border border-[#34176E] bg-[#1A0640]/95 px-3.5 py-2 text-xs font-semibold text-[#F5F3FF] shadow-lg backdrop-blur-md"
    >
      <WifiOff className="h-3.5 w-3.5 text-[#38BDF8]" />
      <span>Offline Mode — All cached lessons ready</span>
    </div>
  );
}
