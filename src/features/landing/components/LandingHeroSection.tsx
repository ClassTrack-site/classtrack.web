import React from 'react';
import { Button } from '@/shared/components/ui';
import { LandingProductPreview } from './LandingProductPreview';

interface LandingHeroSectionProps {
  isAuthenticated: boolean;
  onPrimaryCta: () => void;
}

export const LandingHeroSection: React.FC<LandingHeroSectionProps> = ({
  isAuthenticated,
  onPrimaryCta,
}) => {
  return (
    <section className="pt-10 sm:pt-14 pb-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1120px] mx-auto text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
          CLASSTRACK PARA TU COMUNIDAD EDUCATIVA
        </p>

        <h1 className="text-[42px] sm:text-[64px] lg:text-[82px] font-semibold tracking-[-0.03em] text-text-primary leading-[1.08] mt-4">
          Cada día cuenta.
        </h1>

        <p className="text-[24px] sm:text-[34px] lg:text-[40px] font-semibold tracking-tight text-primary leading-[1.2] mt-2">
          Haz espacio para lo que importa.
        </p>

        <p className="text-[15px] sm:text-[19px] text-text-secondary mt-5 max-w-[650px] mx-auto leading-relaxed">
          Asistencia, horarios y gestión académica. En un solo lugar, con claridad.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Button
            variant="primary"
            pill
            onClick={onPrimaryCta}
            className="h-[44px] px-8 text-[13px] w-full sm:w-auto"
          >
            {isAuthenticated ? 'Ir a mi panel' : 'Ingresar a ClassTrack'}
          </Button>
          <a
            href="#features"
            className="inline-flex items-center justify-center h-[44px] px-8 rounded-full bg-primary-soft hover:bg-primary-soft-hover text-primary text-[13px] font-medium w-full sm:w-auto transition-colors"
          >
            Explorar funciones ↓
          </a>
        </div>
      </div>

      <LandingProductPreview />
    </section>
  );
};
