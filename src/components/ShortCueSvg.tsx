import React from 'react';
import { TranslationPack } from '../i18n/translations';

interface ShortCueSvgProps {
  labels: TranslationPack['diagram'];
}

export const ShortCueSvg: React.FC<ShortCueSvgProps> = ({ labels }) => {
  return (
    <section
      aria-label={labels.heading}
      className="no-print bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
    >
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
          {labels.heading}
        </h2>
      </div>

      <div className="w-full overflow-x-auto" dir="ltr">
        <svg
          viewBox="0 0 960 198"
          role="img"
          aria-label={`${labels.step1Title} -> ${labels.step2Title} -> ${labels.step3Title}`}
          className="w-full min-w-[640px] h-auto block"
        >
          <rect x="0" y="0" width="960" height="198" rx="16" fill="#0F172A" />

          {/* Step 1: Category Feed */}
          <g transform="translate(24, 24)">
            <rect
              x="0"
              y="0"
              width="268"
              height="150"
              rx="14"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <rect x="18" y="18" width="34" height="34" rx="10" fill="#1E40AF" />
            <path
              d="M27 30h16M27 35h12M27 40h14"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x="62"
              y="40"
              fill="#93C5FD"
              fontSize="12"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              01
            </text>
            <text
              x="18"
              y="78"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {labels.step1Title}
            </text>
            <foreignObject x="18" y="88" width="232" height="50">
              <div
                style={{
                  fontSize: '12px',
                  lineHeight: '1.45',
                  color: '#CBD5E1',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {labels.step1Sub}
              </div>
            </foreignObject>
          </g>

          {/* Connector 1 -> 2 */}
          <g>
            <line
              x1="300"
              y1="99"
              x2="334"
              y2="99"
              stroke="#3B82F6"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <polygon points="332,93 343,99 332,105" fill="#3B82F6" />
          </g>

          {/* Step 2: Single Player + Auto-Advance */}
          <g transform="translate(346, 24)">
            <rect
              x="0"
              y="0"
              width="268"
              height="150"
              rx="14"
              fill="#1E293B"
              stroke="#059669"
              strokeWidth="1.5"
            />
            <rect x="18" y="18" width="34" height="34" rx="10" fill="#059669" />
            <polygon points="31,27 43,35 31,43" fill="#FFFFFF" />
            <text
              x="62"
              y="40"
              fill="#6EE7B7"
              fontSize="12"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              02
            </text>
            <text
              x="18"
              y="78"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {labels.step2Title}
            </text>
            <foreignObject x="18" y="88" width="232" height="50">
              <div
                style={{
                  fontSize: '12px',
                  lineHeight: '1.45',
                  color: '#CBD5E1',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {labels.step2Sub}
              </div>
            </foreignObject>
          </g>

          {/* Connector 2 -> 3 */}
          <g>
            <line
              x1="622"
              y1="99"
              x2="656"
              y2="99"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <polygon points="654,93 665,99 654,105" fill="#F59E0B" />
          </g>

          {/* Step 3: Favorites, Watch Later & WhatsApp */}
          <g transform="translate(668, 24)">
            <rect
              x="0"
              y="0"
              width="268"
              height="150"
              rx="14"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <rect x="18" y="18" width="34" height="34" rx="10" fill="#D97706" />
            <circle cx="35" cy="35" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <path
              d="M35 31v4l2.5 2"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x="62"
              y="40"
              fill="#FCD34D"
              fontSize="12"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              03
            </text>
            <text
              x="18"
              y="78"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {labels.step3Title}
            </text>
            <foreignObject x="18" y="88" width="232" height="50">
              <div
                style={{
                  fontSize: '12px',
                  lineHeight: '1.45',
                  color: '#CBD5E1',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {labels.step3Sub}
              </div>
            </foreignObject>
          </g>
        </svg>
      </div>
    </section>
  );
};
