export function MonochromeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Light Mode: Flowing silver-gray silk waves sweeping across pure white */}
      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full dark:hidden"
      >
        <defs>
          {/* Broad translucent silk ribbon gradients (horizontal flow + soft vertical fold) */}
          <linearGradient id="silk-light-1" x1="0%" y1="0%" x2="100%" y2="35%">
            <stop offset="0%" stopColor="#E5E7EB" stopOpacity="0.15" />
            <stop offset="28%" stopColor="#D1D5DB" stopOpacity="0.48" />
            <stop offset="52%" stopColor="#F3F4F6" stopOpacity="0.85" />
            <stop offset="76%" stopColor="#CBD5E1" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#E5E7EB" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id="silk-light-2" x1="100%" y1="10%" x2="0%" y2="85%">
            <stop offset="0%" stopColor="#9CA3AF" stopOpacity="0.06" />
            <stop offset="32%" stopColor="#D1D5DB" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#E5E7EB" stopOpacity="0.62" />
            <stop offset="82%" stopColor="#9CA3AF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F3F4F6" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="silk-light-3" x1="0%" y1="70%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="#D1D5DB" stopOpacity="0.24" />
            <stop offset="40%" stopColor="#9CA3AF" stopOpacity="0.26" />
            <stop offset="68%" stopColor="#E5E7EB" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#F9FAFB" stopOpacity="0.1" />
          </linearGradient>

          {/* Specular satin ridge sheen */}
          <linearGradient id="silk-sheen-light" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#9CA3AF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="silk-thread-light" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6B7280" stopOpacity="0" />
            <stop offset="30%" stopColor="#6B7280" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#9CA3AF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#6B7280" stopOpacity="0" />
          </linearGradient>

          <filter id="silk-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Silk Ribbon 1 — Sweeping upper-left to mid-right satin fold */}
        <path
          d="M-120,210 C180,60 440,340 780,220 C1060,120 1280,260 1560,130 L1560,340 C1260,460 1020,295 740,395 C410,510 150,245 -120,390 Z"
          fill="url(#silk-light-1)"
          filter="url(#silk-soft)"
        />

        {/* Silk Ribbon 2 — Overlapping counter-wave satin drape across center */}
        <path
          d="M-120,440 C220,560 490,260 850,410 C1140,530 1320,360 1560,450 L1560,640 C1280,550 1090,715 800,590 C460,440 210,730 -120,610 Z"
          fill="url(#silk-light-2)"
          filter="url(#silk-soft)"
        />

        {/* Silk Ribbon 3 — Lower sweeping silk veil */}
        <path
          d="M-120,760 C210,635 520,895 880,745 C1150,632 1340,780 1560,695 L1560,910 C1310,985 1110,835 835,930 C490,1045 200,810 -120,930 Z"
          fill="url(#silk-light-3)"
          filter="url(#silk-soft)"
        />

        {/* Crisp satin crest highlights & fine woven silk contour threads */}
        <g fill="none">
          <path
            d="M-80,255 C210,115 470,380 800,265 C1080,168 1290,305 1520,185"
            stroke="url(#silk-sheen-light)"
            strokeWidth="2.5"
          />
          <path
            d="M-80,275 C215,135 475,400 805,285 C1085,188 1295,325 1520,205"
            stroke="url(#silk-thread-light)"
            strokeWidth="1"
          />
          <path
            d="M-80,295 C220,155 480,420 810,305 C1090,208 1300,345 1520,225"
            stroke="url(#silk-thread-light)"
            strokeWidth="0.75"
            opacity="0.7"
          />

          <path
            d="M-80,490 C245,605 510,315 865,460 C1155,580 1330,415 1520,495"
            stroke="url(#silk-sheen-light)"
            strokeWidth="2.2"
          />
          <path
            d="M-80,512 C250,625 515,335 870,480 C1160,600 1335,435 1520,515"
            stroke="url(#silk-thread-light)"
            strokeWidth="1"
          />
          <path
            d="M-80,534 C255,645 520,355 875,500 C1165,620 1340,455 1520,535"
            stroke="url(#silk-thread-light)"
            strokeWidth="0.75"
            opacity="0.65"
          />

          <path
            d="M-80,810 C235,690 545,935 900,790 C1165,682 1350,825 1520,745"
            stroke="url(#silk-sheen-light)"
            strokeWidth="2"
          />
          <path
            d="M-80,832 C240,710 550,955 905,810 C1170,702 1355,845 1520,765"
            stroke="url(#silk-thread-light)"
            strokeWidth="0.9"
          />
        </g>
      </svg>

      {/* Dark Mode: Brushed obsidian & muted silver silk waves across #0A0A0A */}
      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        className="hidden h-full w-full dark:block"
      >
        <defs>
          <linearGradient id="silk-dark-1" x1="0%" y1="0%" x2="100%" y2="35%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="30%" stopColor="#A1A1AA" stopOpacity="0.12" />
            <stop offset="52%" stopColor="#E4E4E7" stopOpacity="0.17" />
            <stop offset="76%" stopColor="#71717A" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="silk-dark-2" x1="100%" y1="10%" x2="0%" y2="85%">
            <stop offset="0%" stopColor="#71717A" stopOpacity="0.03" />
            <stop offset="34%" stopColor="#A1A1AA" stopOpacity="0.1" />
            <stop offset="56%" stopColor="#D4D4D8" stopOpacity="0.14" />
            <stop offset="82%" stopColor="#52525B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="silk-dark-3" x1="0%" y1="70%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="#A1A1AA" stopOpacity="0.06" />
            <stop offset="44%" stopColor="#D4D4D8" stopOpacity="0.13" />
            <stop offset="72%" stopColor="#71717A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="silk-sheen-dark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#A1A1AA" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="silk-thread-dark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A1A1AA" stopOpacity="0" />
            <stop offset="30%" stopColor="#A1A1AA" stopOpacity="0.12" />
            <stop offset="70%" stopColor="#D4D4D8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#A1A1AA" stopOpacity="0" />
          </linearGradient>

          <filter id="silk-soft-dark" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        <path
          d="M-120,210 C180,60 440,340 780,220 C1060,120 1280,260 1560,130 L1560,340 C1260,460 1020,295 740,395 C410,510 150,245 -120,390 Z"
          fill="url(#silk-dark-1)"
          filter="url(#silk-soft-dark)"
        />
        <path
          d="M-120,440 C220,560 490,260 850,410 C1140,530 1320,360 1560,450 L1560,640 C1280,550 1090,715 800,590 C460,440 210,730 -120,610 Z"
          fill="url(#silk-dark-2)"
          filter="url(#silk-soft-dark)"
        />
        <path
          d="M-120,760 C210,635 520,895 880,745 C1150,632 1340,780 1560,695 L1560,910 C1310,985 1110,835 835,930 C490,1045 200,810 -120,930 Z"
          fill="url(#silk-dark-3)"
          filter="url(#silk-soft-dark)"
        />

        <g fill="none">
          <path
            d="M-80,255 C210,115 470,380 800,265 C1080,168 1290,305 1520,185"
            stroke="url(#silk-sheen-dark)"
            strokeWidth="2"
          />
          <path
            d="M-80,275 C215,135 475,400 805,285 C1085,188 1295,325 1520,205"
            stroke="url(#silk-thread-dark)"
            strokeWidth="1"
          />
          <path
            d="M-80,295 C220,155 480,420 810,305 C1090,208 1300,345 1520,225"
            stroke="url(#silk-thread-dark)"
            strokeWidth="0.75"
            opacity="0.7"
          />

          <path
            d="M-80,490 C245,605 510,315 865,460 C1155,580 1330,415 1520,495"
            stroke="url(#silk-sheen-dark)"
            strokeWidth="1.8"
          />
          <path
            d="M-80,512 C250,625 515,335 870,480 C1160,600 1335,435 1520,515"
            stroke="url(#silk-thread-dark)"
            strokeWidth="1"
          />

          <path
            d="M-80,810 C235,690 545,935 900,790 C1165,682 1350,825 1520,745"
            stroke="url(#silk-sheen-dark)"
            strokeWidth="1.8"
          />
          <path
            d="M-80,832 C240,710 550,955 905,810 C1170,702 1355,845 1520,765"
            stroke="url(#silk-thread-dark)"
            strokeWidth="0.9"
          />
        </g>
      </svg>
    </div>
  )
}
