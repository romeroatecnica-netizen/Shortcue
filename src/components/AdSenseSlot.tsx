import React, { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT_ID } from '../config/site';

interface AdSenseSlotProps {
  slotId: string;
  label: string;
  minHeightClass?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  slotId,
  label,
  minHeightClass = 'min-h-[115px]',
}) => {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // AdSense script not loaded or blocked by client browser
    }
  }, []);

  return (
    <aside
      aria-label={label}
      className={`no-print w-full bg-white border border-slate-200 rounded-2xl px-4 py-3 flex flex-col items-center justify-center ${minHeightClass}`}
    >
      {/* Google AdSense Responsive Block (ca-pub-4319665628083464) - Zero-CLS Reserved Container */}
      <span className="text-[11px] font-medium text-slate-400 tracking-wide mb-1.5 select-none">
        {label}
      </span>
      <ins
        className="adsbygoogle block w-full text-center"
        style={{ display: 'block', minHeight: '90px' }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};
