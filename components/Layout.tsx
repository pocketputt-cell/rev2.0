
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      <header className="w-full h-16 bg-white border-b border-slate-200 flex items-center px-6 sticky top-0 z-50">
        <div className="max-w-4xl w-full mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-tighter text-blue-600">BARKO REVISION</h1>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest">v1.0.0</div>
        </div>
      </header>
      <main className="w-full max-w-4xl p-4 md:p-8 flex-1">
        {children}
      </main>
      <footer className="w-full py-6 text-center text-slate-400 text-sm border-t border-slate-100 mt-auto">
        &copy; {new Date().getFullYear()} BARKO REVISION. Study Smarter.
      </footer>
    </div>
  );
};
