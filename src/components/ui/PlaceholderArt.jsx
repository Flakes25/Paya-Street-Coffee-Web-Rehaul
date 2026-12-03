import { getArtTone } from "../../utils/artTones";

function ArtShape({ kind, color }) {
  switch (kind) {
    case "mug":
      return (
        <>
          <path d="M52 40h46v36a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14z" fill={color} />
          <path d="M98 50h6a10 10 0 0 1 0 20h-6" fill="none" stroke={color} strokeWidth="6" />
          <path d="M66 32q4-6 0-12M80 32q4-6 0-12" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
        </>
      );
    case "pastry":
      return (
        <>
          <ellipse cx="80" cy="66" rx="34" ry="20" fill={color} />
          <path d="M60 52q20 8 40 0M56 64q24 10 48 0M62 76q18 8 36 0" stroke="#fff" strokeWidth="3" fill="none" opacity="0.7" strokeLinecap="round" />
        </>
      );
    case "shirt":
      return <path d="M62 26l-26 14 9 18 11-6v44h48V52l11 6 9-18-26-14c-3 9-11 14-18 14s-15-5-18-14z" fill={color} />;
    case "beans":
      return (
        <>
          <path d="M56 34h48l4 58H52z" fill={color} />
          <rect x="62" y="48" width="36" height="24" rx="4" fill="#fff" opacity="0.85" />
          <ellipse cx="80" cy="60" rx="7" ry="10" fill={color} />
        </>
      );
    case "bag":
      return (
        <>
          <path d="M52 48h56l4 46H48z" fill={color} />
          <path d="M64 48v-8a16 16 0 0 1 32 0v8" fill="none" stroke={color} strokeWidth="5" />
        </>
      );
    case "sticker":
      return (
        <>
          <circle cx="80" cy="60" r="30" fill={color} />
          <path d="M66 62a14 14 0 0 0 28 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="70" cy="52" r="3" fill="#fff" />
          <circle cx="90" cy="52" r="3" fill="#fff" />
        </>
      );
    case "event":
      return (
        <>
          <path d="M30 30h100" stroke={color} strokeWidth="3" />
          <path d="M40 30l10 22 10-22zM70 30l10 22 10-22zM100 30l10 22 10-22z" fill={color} />
          <circle cx="80" cy="86" r="16" fill={color} opacity="0.5" />
        </>
      );
    case "pin":
      return (
        <>
          <path d="M80 22a24 24 0 0 0-24 24c0 18 24 46 24 46s24-28 24-46a24 24 0 0 0-24-24z" fill={color} />
          <circle cx="80" cy="46" r="9" fill="#fff" />
        </>
      );
    case "cup":
    default:
      return (
        <>
          <path d="M56 38h48l-5 46a8 8 0 0 1-8 7H69a8 8 0 0 1-8-7z" fill={color} />
          <rect x="52" y="30" width="56" height="9" rx="4.5" fill="#fff" opacity="0.9" />
          <path d="M78 26l12-16" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        </>
      );
  }
}

export default function PlaceholderArt({ kind = "cup", tone = "green", label = "Illustration" }) {
  const palette = getArtTone(tone);

  return (
    <div className="ratio ratio-4x3">
      <svg viewBox="0 0 160 120" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <rect width="160" height="120" fill={palette.background} />
        <ArtShape kind={kind} color={palette.foreground} />
      </svg>
    </div>
  );
}