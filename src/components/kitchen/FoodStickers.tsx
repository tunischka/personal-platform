import type { ReactNode } from "react";

type StickerProps = { className?: string };

function Sticker({ className, label, children }: StickerProps & { label: string; children: ReactNode }) {
  return (
    <span className={`k-sticker ${className ?? ""}`} role="img" aria-label={label}>
      {children}
    </span>
  );
}

export function OnigiriSticker({ className }: StickerProps) {
  return (
    <Sticker className={className} label="Cute onigiri sticker">
      <svg viewBox="0 0 110 110">
        <rect x="3" y="3" width="104" height="104" rx="23" fill="#fbf7ed" stroke="#1c1a17" strokeWidth="2.5" />
        <g stroke="#1c1a17" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M55 21c9 0 31 47 33 57 1 7-4 11-11 11H33c-7 0-12-4-11-11 2-10 24-57 33-57Z" fill="#fffdf7" />
          <path d="M38 66h34v22a4 4 0 0 1-4 4H42a4 4 0 0 1-4-4Z" fill="#1c1a17" />
          <circle cx="45" cy="54" r="2.4" fill="#1c1a17" stroke="none" />
          <circle cx="65" cy="54" r="2.4" fill="#1c1a17" stroke="none" />
          <path d="M51 59q4 4 8 0" fill="none" strokeWidth="2.2" />
          <ellipse cx="38" cy="59" rx="4" ry="2.3" fill="#e8a3a0" stroke="none" opacity=".85" />
          <ellipse cx="72" cy="59" rx="4" ry="2.3" fill="#e8a3a0" stroke="none" opacity=".85" />
          <circle cx="47" cy="34" r="1.2" fill="#1c1a17" stroke="none" />
          <circle cx="62" cy="38" r="1.2" fill="#1c1a17" stroke="none" />
          <circle cx="54" cy="29" r="1.2" fill="#1c1a17" stroke="none" />
        </g>
        <path d="M84 15l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5Z" fill="#e6c25c" stroke="#1c1a17" strokeWidth="1.8" />
      </svg>
    </Sticker>
  );
}

export function SushiSticker({ className }: StickerProps) {
  return (
    <Sticker className={className} label="Cute sushi sticker">
      <svg viewBox="0 0 110 110">
        <rect x="3" y="3" width="104" height="104" rx="23" fill="#fbf7ed" stroke="#1c1a17" strokeWidth="2.5" />
        <g stroke="#1c1a17" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M20 66c0-12 16-19 35-19s35 7 35 19-16 19-35 19-35-7-35-19Z" fill="#fffdf7" />
          <path d="M19 59c4-17 20-27 36-27s32 10 37 27c-12 10-26 6-37 2-11 4-24 8-36-2Z" fill="#cf452e" />
          <path d="M31 49c5-5 11-7 17-7M48 42c5 1 9 3 13 5M65 49c4 2 7 5 9 8" fill="none" stroke="#f7d9c9" strokeWidth="2.4" />
          <rect x="31" y="41" width="12" height="44" rx="3" fill="#1c1a17" />
          <circle cx="62" cy="66" r="2.3" fill="#1c1a17" stroke="none" />
          <circle cx="76" cy="66" r="2.3" fill="#1c1a17" stroke="none" />
          <path d="M65 71q4 4 8 0" fill="none" strokeWidth="2.2" />
          <ellipse cx="55" cy="70" rx="3.8" ry="2.2" fill="#e8a3a0" stroke="none" opacity=".8" />
          <circle cx="82" cy="47" r="5" fill="#5b7a4c" stroke="none" />
          <circle cx="80" cy="45" r="1" fill="#fbf7ed" stroke="none" />
        </g>
      </svg>
    </Sticker>
  );
}

export function TomatoSticker({ className }: StickerProps) {
  return (
    <Sticker className={className} label="Cute tomato sticker">
      <svg viewBox="0 0 110 110">
        <rect x="3" y="3" width="104" height="104" rx="23" fill="#fbf7ed" stroke="#1c1a17" strokeWidth="2.5" />
        <g stroke="#1c1a17" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="55" cy="60" r="27" fill="#cf452e" />
          <path d="M55 31l5 7 8-5-4 9 9 1-7 5 5 6-9-2-1 9-5-7-6 7-1-9-9 2 5-6-7-5 9-1-4-9 8 5Z" fill="#5b7a4c" />
          <path d="M55 31V21" fill="none" />
          <circle cx="45" cy="58" r="2.3" fill="#1c1a17" stroke="none" />
          <circle cx="65" cy="58" r="2.3" fill="#1c1a17" stroke="none" />
          <path d="M51 63q4 4 8 0" fill="none" strokeWidth="2.2" />
          <ellipse cx="38" cy="64" rx="4" ry="2.2" fill="#f3b4a8" stroke="none" opacity=".85" />
          <ellipse cx="72" cy="64" rx="4" ry="2.2" fill="#f3b4a8" stroke="none" opacity=".85" />
          <path d="M42 44q5-5 11-6" fill="none" stroke="#fbf7ed" strokeWidth="2.4" opacity=".85" />
        </g>
      </svg>
    </Sticker>
  );
}

export function TamagoSticker({ className }: StickerProps) {
  return (
    <Sticker className={className} label="Cute tamagoyaki sticker">
      <svg viewBox="0 0 110 110">
        <rect x="3" y="3" width="104" height="104" rx="23" fill="#fbf7ed" stroke="#1c1a17" strokeWidth="2.5" />
        <g stroke="#1c1a17" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M20 28l70 60" fill="none" strokeWidth="2" opacity=".55" />
          <rect x="24" y="34" width="62" height="46" rx="9" fill="#e6c25c" />
          <path d="M34 35v44M72 35v44" fill="none" stroke="#c9a544" strokeWidth="2" />
          <circle cx="47" cy="55" r="2.3" fill="#1c1a17" stroke="none" />
          <circle cx="63" cy="55" r="2.3" fill="#1c1a17" stroke="none" />
          <path d="M52 60q3 4 6 0" fill="none" strokeWidth="2.2" />
          <ellipse cx="40" cy="60" rx="3.8" ry="2.2" fill="#cf452e" stroke="none" opacity=".55" />
          <ellipse cx="70" cy="60" rx="3.8" ry="2.2" fill="#cf452e" stroke="none" opacity=".55" />
        </g>
      </svg>
    </Sticker>
  );
}

export function TakoyakiSticker({ className }: StickerProps) {
  return (
    <Sticker className={className} label="Cute takoyaki sticker">
      <svg viewBox="0 0 110 110">
        <rect x="3" y="3" width="104" height="104" rx="23" fill="#fbf7ed" stroke="#1c1a17" strokeWidth="2.5" />
        <g stroke="#1c1a17" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="55" cy="58" r="27" fill="#c58a4d" />
          <path d="M35 49q8-6 15 0t15 0 12 1" fill="none" stroke="#2a2118" strokeWidth="3" />
          <path d="M37 56q7 6 14 0t14 0 11 0" fill="none" stroke="#fbf7ed" strokeWidth="2.2" />
          <circle cx="45" cy="64" r="2.3" fill="#1c1a17" stroke="none" />
          <circle cx="65" cy="64" r="2.3" fill="#1c1a17" stroke="none" />
          <path d="M51 69q4 4 8 0" fill="none" strokeWidth="2.2" />
          <circle cx="40" cy="44" r="1.2" fill="#5b7a4c" stroke="none" />
          <circle cx="68" cy="43" r="1.2" fill="#5b7a4c" stroke="none" />
          <circle cx="55" cy="49" r="1.2" fill="#5b7a4c" stroke="none" />
        </g>
      </svg>
    </Sticker>
  );
}

export function BowlSticker({ className }: StickerProps) {
  return (
    <Sticker className={className} label="Cute rice bowl sticker">
      <svg viewBox="0 0 110 110">
        <rect x="3" y="3" width="104" height="104" rx="23" fill="#fbf7ed" stroke="#1c1a17" strokeWidth="2.5" />
        <g stroke="#1c1a17" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M22 54h66c-2 20-14 32-33 32S24 74 22 54Z" fill="#cf452e" />
          <path d="M28 54c3-17 14-25 27-25s24 8 27 25Z" fill="#fffdf7" />
          <path d="M28 54h54" fill="none" />
          <circle cx="47" cy="46" r="2.3" fill="#1c1a17" stroke="none" />
          <circle cx="63" cy="46" r="2.3" fill="#1c1a17" stroke="none" />
          <path d="M51 51q4 4 8 0" fill="none" strokeWidth="2.2" />
          <ellipse cx="40" cy="51" rx="3.6" ry="2.1" fill="#e8a3a0" stroke="none" opacity=".85" />
          <ellipse cx="70" cy="51" rx="3.6" ry="2.1" fill="#e8a3a0" stroke="none" opacity=".85" />
          <path d="M70 20l24 42M80 17l21 38" fill="none" strokeWidth="2.4" />
        </g>
      </svg>
    </Sticker>
  );
}
