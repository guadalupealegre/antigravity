import React from 'react';

export default function Navbar({ currentPage, setCurrentPage, user, onLogout }) {
  const handleNavClick = (sectionId) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      // Esperar a que la página cambie y luego hacer scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel px-6 py-4 flex items-center justify-between border-b border-brand-outline/10">
      {/* Logo */}
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setCurrentPage('home')}
      >
        <div className="w-10 h-10 text-brand-secondary transition-transform group-hover:scale-105">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M35 30V70H55" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M45 30V70H65" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
            <path d="M55 30L65 50L55 70" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <span className="font-heading font-extrabold text-lg tracking-wider text-brand-on-surface group-hover:text-brand-secondary transition-colors">
            GUADALUPE ALEGRE
          </span>
          <span className="text-xs block text-brand-secondary font-mono tracking-widest uppercase">
            dev
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        <button 
          onClick={() => handleNavClick('home')} 
          className="text-sm font-medium hover:text-brand-secondary transition-colors cursor-pointer"
        >
          Inicio
        </button>
        <button 
          onClick={() => handleNavClick('experiencia')} 
          className="text-sm font-medium hover:text-brand-secondary transition-colors cursor-pointer"
        >
          Experiencia
        </button>
        <button 
          onClick={() => handleNavClick('habilidades')} 
          className="text-sm font-medium hover:text-brand-secondary transition-colors cursor-pointer"
        >
          Habilidades
        </button>
        <button 
          onClick={() => handleNavClick('proyectos')} 
          className="text-sm font-medium hover:text-brand-secondary transition-colors cursor-pointer"
        >
          Proyectos
        </button>
        <button 
          onClick={() => handleNavClick('sobre-mi')} 
          className="text-sm font-medium hover:text-brand-secondary transition-colors cursor-pointer"
        >
          Sobre Mí
        </button>
        <button 
          onClick={() => handleNavClick('contacto')} 
          className="text-sm font-medium hover:text-brand-secondary transition-colors cursor-pointer"
        >
          Contacto
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <button 
              onClick={() => setCurrentPage('admin')}
              className={`text-sm font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer ${
                currentPage === 'admin' 
                  ? 'bg-brand-secondary text-brand-on-secondary shadow-md' 
                  : 'border border-brand-secondary/40 text-brand-secondary hover:bg-brand-secondary/10'
              }`}
            >
              Admin
            </button>
            <button 
              onClick={onLogout}
              className="text-sm font-medium text-brand-on-surface-variant hover:text-brand-secondary transition-colors cursor-pointer"
            >
              Salir
            </button>
          </>
        ) : (
          <button 
            onClick={() => setCurrentPage('login')}
            className={`text-sm font-semibold px-5 py-2 rounded-xl transition-all cursor-pointer border border-brand-secondary/50 text-brand-secondary hover:bg-brand-secondary/10 hover:shadow-lg`}
          >
            Acceso Admin
          </button>
        )}
      </div>
    </nav>
  );
}
