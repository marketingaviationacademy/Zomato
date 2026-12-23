import { useState } from 'react';
import { ArrowRight, Check, Plane } from 'lucide-react';

interface StepCardProps {
  stepLabel: string;
  title: string;
  description: string;
  buttonText: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
  isVisited?: boolean;
  visitedLabel?: string;
  shouldPulseButton?: boolean;
  animationClass?: string;
  onActivate: () => void;
  onButtonHover: () => void;
}

export function StepCard({
  stepLabel,
  title,
  description,
  buttonText,
  href,
  imageUrl,
  imageAlt,
  imagePosition = 'object-center',
  isVisited = false,
  visitedLabel = 'VISITED',
  shouldPulseButton = false,
  animationClass = '',
  onActivate,
  onButtonHover,
}: StepCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className={[
        'group flex flex-col h-full rounded-xl border p-4 xl:p-6 transition-colors duration-500 ease-out',
        isVisited
          ? 'bg-[#F1F8F4] border-[#C5E0D0]'
          : 'bg-[#F8F9FA] border-[#E6EAEC]',
        animationClass,
      ].join(' ')}
    >
      {/* Clean aviation photograph */}
      <div className="relative w-full aspect-[16/9] md:aspect-auto md:h-[clamp(158px,24vh,238px)] overflow-hidden rounded-lg bg-[#EAEFF2] mb-3.5 xl:mb-4 shrink-0">
        {!imageError ? (
          <img
            src={imageUrl}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={[
              'h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]',
              imagePosition,
            ].join(' ')}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#ECEFF1] text-[#68757C]">
            <Plane className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wide">{title}</span>
          </div>
        )}
      </div>

      {/* Step indicator + optional inline visited confirmation (no pill box) */}
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <span
          className={[
            'text-[11px] sm:text-xs font-semibold tracking-[0.16em] transition-colors duration-500',
            isVisited ? 'text-[#1A6B41]' : 'text-[#E4291E]',
          ].join(' ')}
        >
          {stepLabel}
        </span>

        {isVisited && (
          <span
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#1A6B41] animate-visited-label"
            aria-live="polite"
          >
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1A6B41] text-white animate-tick-in">
              <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
            </span>
            {visitedLabel}
          </span>
        )}
      </div>

      {/* Card heading */}
      <h2
        className={[
          'text-base sm:text-[17px] xl:text-lg font-bold tracking-[0.02em] leading-snug mb-1 transition-colors duration-500',
          isVisited ? 'text-[#165936]' : 'text-[#263034]',
        ].join(' ')}
      >
        {title}
      </h2>

      {/* Description */}
      <p className="text-[13px] sm:text-[13.5px] xl:text-sm leading-relaxed text-[#525E64] mb-4 xl:mb-5">
        {description}
      </p>

      {/* Action button pinned to bottom baseline so both cards match perfectly */}
      <div className="mt-auto">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onActivate}
          onMouseEnter={onButtonHover}
          className={[
            'group/btn flex h-11 xl:h-12 w-full items-center justify-center gap-2 rounded-lg px-5 text-xs sm:text-[13px] font-semibold tracking-[0.08em] text-white whitespace-nowrap transition-colors duration-300 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
            isVisited
              ? 'bg-[#1A6B41] hover:bg-[#145534] focus-visible:ring-[#1A6B41]'
              : 'bg-[#E4291E] hover:bg-[#C92117] focus-visible:ring-[#E4291E]',
            shouldPulseButton ? 'animate-step-two-pulse' : '',
          ].join(' ')}
        >
          <span>{buttonText}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover/btn:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
