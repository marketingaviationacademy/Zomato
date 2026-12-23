import { useCallback, useEffect, useState } from 'react';
import {
  HeadingFlightPath,
  SubtleAviationBackdrop,
} from './components/AviationGraphics';
import { StepCard } from './components/StepCard';
import { GATEWAY_CONFIG } from './config/gateway';
import { aviationAudio } from './utils/aviationAudio';

export default function App() {
  // Temporary in-memory state ONLY. Always resets to false on page refresh.
  const [hasVisitedStepOne, setHasVisitedStepOne] = useState(false);

  useEffect(() => {
    // Attempt silent ambience start (gracefully respects browser autoplay rules).
    aviationAudio.tryAutoStart();

    // Unlock audio cleanly on first user interaction without any popup or UI control.
    const handleFirstInteraction = () => {
      aviationAudio.unlock();
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener('keydown', handleFirstInteraction, {
      passive: true,
    });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const handleStepOneClick = useCallback(() => {
    aviationAudio.playStepOneConfirm();
    setHasVisitedStepOne(true);
  }, []);

  const handleStepTwoClick = useCallback(() => {
    aviationAudio.playStepTwoConfirm();
  }, []);

  const handleButtonHover = useCallback(() => {
    aviationAudio.playSubtleDetent();
  }, []);

  return (
    <div className="relative min-h-dvh bg-white text-[#263034] flex flex-col overflow-x-hidden">
      <SubtleAviationBackdrop />

      <div className="relative z-10 flex flex-1 flex-col justify-between w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-5 sm:py-6 xl:py-8">
        {/* Header */}
        <header className="flex flex-col items-center text-center shrink-0">
          <div className="mb-2.5 sm:mb-3 xl:mb-4 animate-logo-in">
            <img
              src={GATEWAY_CONFIG.logoPath}
              alt={GATEWAY_CONFIG.logoAlt}
              className="h-9 sm:h-10 xl:h-12 w-auto object-contain mx-auto"
              draggable={false}
            />
          </div>

          <HeadingFlightPath />

          <h1 className="mt-1 sm:mt-1.5 text-[22px] sm:text-[26px] xl:text-[31px] font-bold tracking-[0.04em] leading-tight text-[#263034] text-balance animate-heading-in">
            {GATEWAY_CONFIG.headline}
          </h1>

          <p className="mt-1.5 sm:mt-2 max-w-[580px] text-[13px] sm:text-[14px] xl:text-[15px] leading-relaxed text-[#525E64] text-balance animate-subtitle-in">
            {GATEWAY_CONFIG.subtitle}
          </p>
        </header>

        {/* Two Equal Side-by-Side Step Cards */}
        <main className="my-4 sm:my-5 xl:my-6 flex-1 flex items-center min-h-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7 w-full items-stretch">
            <StepCard
              stepLabel={GATEWAY_CONFIG.stepOne.stepLabel}
              title={GATEWAY_CONFIG.stepOne.title}
              description={GATEWAY_CONFIG.stepOne.description}
              buttonText={GATEWAY_CONFIG.stepOne.buttonText}
              href={GATEWAY_CONFIG.stepOne.url}
              imageUrl={GATEWAY_CONFIG.stepOne.imageUrl}
              imageAlt={GATEWAY_CONFIG.stepOne.imageAlt}
              imagePosition="object-center"
              isVisited={hasVisitedStepOne}
              visitedLabel={GATEWAY_CONFIG.stepOne.visitedLabel}
              animationClass="animate-card-one"
              onActivate={handleStepOneClick}
              onButtonHover={handleButtonHover}
            />

            <StepCard
              stepLabel={GATEWAY_CONFIG.stepTwo.stepLabel}
              title={GATEWAY_CONFIG.stepTwo.title}
              description={GATEWAY_CONFIG.stepTwo.description}
              buttonText={GATEWAY_CONFIG.stepTwo.buttonText}
              href={GATEWAY_CONFIG.stepTwo.url}
              imageUrl={GATEWAY_CONFIG.stepTwo.imageUrl}
              imageAlt={GATEWAY_CONFIG.stepTwo.imageAlt}
              imagePosition="object-[center_26%]"
              shouldPulseButton={hasVisitedStepOne}
              animationClass="animate-card-two"
              onActivate={handleStepTwoClick}
              onButtonHover={handleButtonHover}
            />
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="text-center shrink-0 pt-1 animate-footer-in">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#3B464C]">
            {GATEWAY_CONFIG.footer.tagline}
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-[#68757C]">
            {GATEWAY_CONFIG.footer.attribution}
          </p>
        </footer>
      </div>
    </div>
  );
}
