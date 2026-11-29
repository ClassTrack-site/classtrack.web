import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/shared/hooks/useAuth';
import { Button } from '@/shared/components/ui';
import { LoginModal } from '@/features/auth';
import { School, ArrowRight } from 'lucide-react';
import { LandingHeroSection } from '../components/LandingHeroSection';
import { LandingFeaturesSection } from '../components/LandingFeaturesSection';
import { LandingRolesSection } from '../components/LandingRolesSection';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated, activeProfile, user } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const isLoginFromUrl = searchParams.get('login') === 'true';
  const modalOpen = isLoginModalOpen || isLoginFromUrl;

  const handleCloseModal = () => {
    setIsLoginModalOpen(false);
    if (isLoginFromUrl) {
      const next = new URLSearchParams(searchParams);
      next.delete('login');
      setSearchParams(next, { replace: true });
    }
  };

  const handleCtaClick = () => {
    if (isAuthenticated) {
      if (user?.isGlobalAdmin) navigate('/admin/dashboard');
      else if (activeProfile?.role === 'teacher') navigate('/teacher/today');
      else if (activeProfile?.role === 'school_admin') navigate('/dashboard');
      else navigate('/student/schedule');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* iOS Translucent Header Bar */}
      <header className="sticky top-0 z-50 w-full ios-glass border-b border-black/[0.04] transition-colors">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="ClassTrack"
              className="h-8 w-auto object-contain"
            />
          </div>

          <nav aria-label="Navegación de portada" className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#features" className="hover:text-primary transition-colors">Características</a>
            <a href="#roles" className="hover:text-primary transition-colors">Perfiles y Roles</a>
            <a href="#security" className="hover:text-primary transition-colors">Seguridad Multi-Tenant</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={handleCtaClick}
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              className="font-bold shadow-sky-500/20"
            >
              {isAuthenticated ? 'Ir a mi Panel' : 'Iniciar Sesión'}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <LandingHeroSection
          isAuthenticated={isAuthenticated}
          onPrimaryCta={handleCtaClick}
          onOpenDemoModal={() => setIsLoginModalOpen(true)}
        />

        <LandingFeaturesSection />

        <LandingRolesSection />

        {/* Final Call to Action */}
        <section id="security" className="py-16 px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-tr from-sky-600 to-sky-500 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl shadow-sky-500/20">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Comienza a gestionar tu institución educativa hoy
            </h2>
            <p className="max-w-xl mx-auto text-xs sm:text-sm text-sky-100 font-medium leading-relaxed">
              Accede a la plataforma con tu correo institucional y experimenta la rapidez del sistema de asistencia de ClassTrack.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                variant="secondary"
                size="lg"
                onClick={handleCtaClick}
                className="w-full sm:w-auto font-black bg-white text-primary-text-on-soft hover:bg-slate-100"
                leftIcon={<School className="h-5 w-5" />}
              >
                {isAuthenticated ? 'Abrir mi Panel' : 'Iniciar Sesión'}
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-black/[0.04] text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img src="/favicon.png" alt="ClassTrack" className="h-6 w-6 rounded-lg object-contain" />
            <span className="font-bold text-slate-700">ClassTrack</span>
            <span>— Todos los derechos reservados © 2026</span>
          </div>
          <div className="flex items-center gap-4 text-slate-500">
            <button
              type="button"
              onClick={() => setIsLoginModalOpen(true)}
              className="hover:text-slate-800 transition-colors font-medium cursor-pointer"
            >
              Acceso a Usuarios
            </button>
            <a href="#features" className="hover:text-slate-800 transition-colors font-medium">
              Manual y Guía
            </a>
          </div>
        </div>
      </footer>

      {/* Modal / BottomSheet de Inicio de Sesión */}
      <LoginModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};
