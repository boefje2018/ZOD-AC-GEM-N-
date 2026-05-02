import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-5 md:py-8">
      <header className="max-w-6xl mx-auto mb-6 md:mb-10">
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-emerald-300 tracking-[0.2em]">MOBILE-FIRST UI</p>
            <h1 className="text-xl md:text-3xl font-extrabold">FitPlan Pro</h1>
          </div>
          <nav className="text-xs md:text-sm flex gap-3 text-slate-300">
            <a href="#" className="hover:text-white">Ana Sayfa</a>
            <a href="#" className="hover:text-white">Builder</a>
            <a href="#" className="hover:text-white">Profil</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">{children}</main>

      <footer className="max-w-6xl mx-auto mt-8 md:mt-12 border-t border-white/10 pt-4 text-xs text-slate-400">
        © {new Date().getFullYear()} FitPlan Pro • HTML5/CSS3 tabanlı responsive fitness planlama deneyimi.
      </footer>
    </div>
  );
};

export default Layout;
