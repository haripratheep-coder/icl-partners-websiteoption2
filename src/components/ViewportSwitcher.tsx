import React, { useEffect, useState } from 'react';

export type ViewportPreset = 'live' | 390;

interface ViewportSwitcherProps {
  preset: ViewportPreset;
  onChange: (preset: ViewportPreset) => void;
}

const PRESETS: { id: ViewportPreset; label: string }[] = [
  { id: 'live', label: 'Desktop' },
  { id: 390, label: 'Mobile' },
];

export function ViewportSwitcher({
  preset,
  onChange,
}: ViewportSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Viewport width switcher"
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-0.5 bg-[#1C352D] border border-[#FBF7F1]/20 p-1.5 shadow-lg max-w-[calc(100vw-32px)]"
    >
      {PRESETS.map((item) => {
        const active = preset === item.id;
        return (
          <button
            key={String(item.id)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.id)}
            className={`px-3.5 py-1.5 font-sans font-medium text-[12px] tracking-[0.06em] tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
              active
                ? 'bg-[#D7AD6B] text-[#1C352D]'
                : 'text-[#FBF7F1]/80 hover:text-[#FBF7F1]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

interface ViewportFrameProps {
  width: number;
}

export function ViewportFrame({ width }: ViewportFrameProps) {
  const [windowWidth, setWindowWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const availableWidth = Math.max(320, windowWidth - 48);
  const scale = width > availableWidth ? availableWidth / width : 1;

  return (
    <div className="min-h-screen w-full bg-[#152620] flex flex-col items-center py-6 px-4 overflow-x-hidden">
      <div className="mb-3 font-sans text-[12px] tracking-[0.14em] uppercase text-[#FBF7F1]/70 tabular-nums">
        {width}px{scale < 1 ? ` (scaled ${Math.round(scale * 100)}%)` : ''}
      </div>
      <div
        style={{
          width: `${width * scale}px`,
          height: 'calc(100vh - 96px)',
        }}
        className="relative overflow-hidden border border-[#FBF7F1]/20 bg-[#FBF7F1] shadow-2xl"
      >
        <iframe
          key={width}
          src="/?embedded=1"
          title={`ICL Partners ${width}px preview`}
          style={{
            width: `${width}px`,
            height: `${100 / scale}%`,
            transform: scale < 1 ? `scale(${scale})` : undefined,
            transformOrigin: 'top left',
          }}
          className="border-0 bg-[#FBF7F1]"
        />
      </div>
    </div>
  );
}
