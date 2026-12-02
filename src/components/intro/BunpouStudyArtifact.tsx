interface BunpouStudyArtifactProps {
  settled: boolean;
  reducedMotion: boolean;
}

export function BunpouStudyArtifact({
  settled,
  reducedMotion,
}: BunpouStudyArtifactProps) {
  return (
    <div
      className={`relative flex items-center justify-center select-none ${settled && !reducedMotion ? "animate-study-float" : ""}`}
    >
      <div
        aria-hidden="true"
        className="kyoto-artifact-aura"
        style={{ opacity: settled ? 0.9 : 0.55 }}
      />
      <div
        aria-hidden="true"
        className="kyoto-artifact-card"
        style={{
          opacity: settled ? 0.96 : 0,
          transform: settled
            ? "translate3d(0, 0, 0) rotate(-6deg)"
            : "translate3d(0, 14px, 0) rotate(-6deg)",
        }}
      >
        <div
          className="flex items-center justify-between text-[10px] font-medium tracking-wider"
          style={{ color: "#E6B85C" }}
        >
          <span>JLPT · 継続</span>
          <span
            className="kyoto-font-mono"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            N5–N4
          </span>
        </div>
        <div
          className="kyoto-font-jp text-sm font-semibold"
          style={{ color: "#F8F3EA" }}
        >
          <ruby>
            日本語
            <rt style={{ fontSize: "9px", color: "#E6B85C" }}>にほんご</rt>
          </ruby>
          を
          <ruby>
            学<rt style={{ fontSize: "9px", color: "#E6B85C" }}>まな</rt>
          </ruby>
          ぶ
        </div>
        <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.72)" }}>
          Every word opens a new world
        </div>
      </div>

      <svg
        viewBox="0 0 340 460"
        className="kyoto-artifact-svg"
        role="img"
        aria-label="Japanese Language Compendium Book and Calligraphy Brush"
      >
        <defs>
          <linearGradient
            id="bunpouCoverGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#1E2B45" />
            <stop offset="52%" stopColor="#131C30" />
            <stop offset="100%" stopColor="#0B101D" />
          </linearGradient>
          <linearGradient
            id="bunpouSpineGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#7E1F18" />
            <stop offset="45%" stopColor="#D95B38" />
            <stop offset="100%" stopColor="#651711" />
          </linearGradient>
          <linearGradient
            id="bunpouGoldGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#F6DF9B" />
            <stop offset="50%" stopColor="#E6B85C" />
            <stop offset="100%" stopColor="#B8842E" />
          </linearGradient>
          <linearGradient
            id="bunpouPagesGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#EAE0CE" />
            <stop offset="50%" stopColor="#F7F1E5" />
            <stop offset="100%" stopColor="#D6C9B2" />
          </linearGradient>
          <linearGradient
            id="fudeWoodGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#5A331C" />
            <stop offset="45%" stopColor="#8C5430" />
            <stop offset="100%" stopColor="#3D2111" />
          </linearGradient>
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8F221A" />
            <stop offset="50%" stopColor="#D95B38" />
            <stop offset="100%" stopColor="#9B251B" />
          </linearGradient>
        </defs>

        <g>
          <path
            d="M154 372 L154 438 L166 426 L178 438 L178 372 Z"
            fill="url(#ribbonGrad)"
          />
          <circle cx="166" cy="418" r="4.5" fill="url(#bunpouGoldGrad)" />
        </g>

        <path
          d="M74 368 L272 368 L286 380 L88 380 Z"
          fill="url(#bunpouPagesGrad)"
        />
        <path
          d="M272 44 L288 56 L288 380 L272 368 Z"
          fill="url(#bunpouPagesGrad)"
        />
        <line
          x1="277"
          y1="50"
          x2="277"
          y2="372"
          stroke="#BFAF96"
          strokeWidth="0.8"
        />
        <line
          x1="282"
          y1="53"
          x2="282"
          y2="375"
          stroke="#BFAF96"
          strokeWidth="0.8"
        />

        <rect
          x="70"
          y="42"
          width="218"
          height="338"
          rx="11"
          fill="#070B14"
          opacity="0.85"
        />
        <rect
          x="66"
          y="38"
          width="212"
          height="338"
          rx="10"
          fill="url(#bunpouCoverGrad)"
          stroke="rgba(230,184,92,0.45)"
          strokeWidth="1.4"
        />
        <path
          d="M66 48 Q66 38 76 38 L94 38 L94 376 L76 376 Q66 376 66 366 Z"
          fill="url(#bunpouSpineGrad)"
        />
        <line
          x1="94"
          y1="39"
          x2="94"
          y2="375"
          stroke="url(#bunpouGoldGrad)"
          strokeWidth="1.2"
          opacity="0.8"
        />
        <rect
          x="110"
          y="56"
          width="152"
          height="302"
          rx="6"
          fill="none"
          stroke="url(#bunpouGoldGrad)"
          strokeWidth="1"
          opacity="0.6"
        />
        <rect
          x="150"
          y="86"
          width="72"
          height="156"
          rx="4"
          fill="#FAF4E8"
          stroke="url(#bunpouGoldGrad)"
          strokeWidth="1.5"
        />

        <text
          x="186"
          y="126"
          textAnchor="middle"
          fill="#1A1614"
          fontSize="24"
          fontWeight="700"
          fontFamily="'Noto Sans JP', sans-serif"
        >
          日
        </text>
        <text
          x="186"
          y="158"
          textAnchor="middle"
          fill="#1A1614"
          fontSize="24"
          fontWeight="700"
          fontFamily="'Noto Sans JP', sans-serif"
        >
          本
        </text>
        <text
          x="186"
          y="190"
          textAnchor="middle"
          fill="#1A1614"
          fontSize="24"
          fontWeight="700"
          fontFamily="'Noto Sans JP', sans-serif"
        >
          語
        </text>
        <text
          x="186"
          y="224"
          textAnchor="middle"
          fill="#D95B38"
          fontSize="22"
          fontWeight="700"
          fontFamily="'Noto Sans JP', sans-serif"
        >
          の旅
        </text>

        <rect
          x="156"
          y="260"
          width="60"
          height="24"
          rx="3"
          fill="#D95B38"
          stroke="#E6B85C"
          strokeWidth="0.9"
        />
        <text
          x="186"
          y="276"
          textAnchor="middle"
          fill="#FAF4E8"
          fontSize="11"
          fontWeight="600"
          letterSpacing="1.5"
          fontFamily="'IBM Plex Mono', monospace"
        >
          日本語
        </text>
        <text
          x="186"
          y="312"
          textAnchor="middle"
          fill="url(#bunpouGoldGrad)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="2.2"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          NIHONGO STUDIO
        </text>
        <text
          x="186"
          y="332"
          textAnchor="middle"
          fill="rgba(244,239,230,0.68)"
          fontSize="9"
          letterSpacing="1.2"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          SPEAK WITH HEART
        </text>

        <g transform="translate(282, 48) rotate(13)">
          <rect
            x="0"
            y="0"
            width="13"
            height="238"
            rx="6"
            fill="url(#fudeWoodGrad)"
            stroke="rgba(230,184,92,0.35)"
            strokeWidth="0.8"
          />
          <rect
            x="-0.5"
            y="22"
            width="14"
            height="8"
            rx="1"
            fill="url(#bunpouGoldGrad)"
          />
          <rect
            x="-0.5"
            y="230"
            width="14"
            height="16"
            rx="2"
            fill="#EAE0CE"
          />
          <path d="M1 246 Q6.5 288 6.5 294 Q6.5 288 12 246 Z" fill="#171B24" />
          <path d="M4 275 Q6.5 292 6.5 294 Q7 291 9 275 Z" fill="#0B0D13" />
        </g>
      </svg>
    </div>
  );
}
