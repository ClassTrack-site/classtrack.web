import React from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/shared/hooks/useAuth';
import { Button } from '@/shared/components/ui';
import { LandingHeroSection } from '../components/LandingHeroSection';
import { LandingFeaturesSection } from '../components/LandingFeaturesSection';
import { LandingRolesSection } from '../components/LandingRolesSection';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, activeProfile, user } = useAuth();

  if (searchParams.get('login') === 'true') {
    return <Navigate to="/login" replace />;
  }

  const handleCtaClick = () => {
    if (isAuthenticated) {
      if (user?.isGlobalAdmin) navigate('/admin/dashboard');
      else if (activeProfile?.role === 'teacher') navigate('/teacher/today');
      else if (activeProfile?.role === 'school_admin') navigate('/dashboard');
      else navigate('/student/schedule');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans selection:bg-primary selection:text-on-primary">
      {/* Navegación superior limpia (Figma 01 · ClassTrack — Inicio público) */}
      <header className="sticky top-0 z-50 w-full bg-surface/90 backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-20 h-[80px] flex items-center justify-between border-b border-border">
          <span className="text-[23px] font-semibold tracking-tight text-text-primary">
            ClassTrack
          </span>

          <nav
            aria-label="Navegación de portada"
            className="hidden md:flex items-center gap-10 text-[12px] font-normal text-text-body"
          >
            <a href="#features" className="hover:text-text-primary transition-colors">
              Características
            </a>
            <a href="#roles" className="hover:text-text-primary transition-colors">
              Para tu comunidad
            </a>
            <a href="#security" className="hover:text-text-primary transition-colors">
              Acceso institucional
            </a>
          </nav>

          <Button
            variant="primary"
            pill
            onClick={handleCtaClick}
            className="h-[44px] px-7 sm:px-9 text-[13px]"
          >
            {isAuthenticated ? 'Ir al panel' : 'Ingresar'}
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <LandingHeroSection isAuthenticated={isAuthenticated} onPrimaryCta={handleCtaClick} />
        <LandingFeaturesSection />
        <LandingRolesSection />

        {/* Banner Azul Final CTA */}
        <section className="py-14 px-4 sm:px-6 lg:px-10">
          <div className="max-w-[1120px] mx-auto bg-primary text-on-primary rounded-[28px] px-6 py-11 sm:py-14 text-center">
            <h2 className="text-[28px] sm:text-[38px] font-semibold tracking-tight">
              Tu próximo gran día empieza aquí.
            </h2>
            <p className="text-[15px] sm:text-[16px] text-cta-subtext mt-3 max-w-[560px] mx-auto">
              Entra a tu espacio académico y sigue haciendo que cada día cuente.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={handleCtaClick}
                className="inline-flex items-center justify-center h-[46px] px-9 rounded-full bg-surface text-primary text-[13px] font-medium hover:bg-surface-subtle transition-colors cursor-pointer"
              >
                {isAuthenticated ? 'Abrir mi panel →' : 'Ingresar a mi cuenta →'}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="px-6 sm:px-10 lg:px-20 pt-4 pb-10">
        <div className="max-w-[1280px] mx-auto border-t border-border-control pt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-[21px] font-semibold tracking-tight text-text-primary">ClassTrack</p>
            <p className="text-[12px] text-text-secondary mt-2">
              Gestión académica, con claridad.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-3 text-[12px] text-text-secondary">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <a href="#features" className="hover:text-text-primary transition-colors">
                Características
              </a>
              <a href="#roles" className="hover:text-text-primary transition-colors">
                Comunidad
              </a>
              <a href="#security" className="hover:text-text-primary transition-colors">
                Acceso institucional
              </a>
            </div>
            <p className="text-[11px]">© 2026 ClassTrack</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
