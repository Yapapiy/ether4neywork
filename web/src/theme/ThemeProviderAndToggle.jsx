// ThemeProviderAndToggle.jsx
// Componente único que implementa: ThemeProvider, useTheme hook e ThemeToggle
// Requisitos: TailwindCSS (modo dark via class 'dark'), Framer Motion opcional (instale 'framer-motion' se quiser animação)

import React, { createContext, useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion'; // opcional, remova se não quiser animação

// Constantes
const STORAGE_KEY = 'site-theme'; // 'light' | 'dark' | 'system'

// Util: detectar preferência do sistema
function getSystemPreference() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Aplica a classe 'dark' no <html> (ou no body) conforme o tema
function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

// Contexto e Provider
const ThemeContext = createContext({
  theme: 'light',
  setTheme: (t) => {},
  isDark: false,
  toggle: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored || 'system';
    } catch (e) {
      return 'system';
    }
  });

  // atualiza tema real (light/dark) a partir do estado (pode ser 'system')
  useEffect(() => {
    const apply = () => {
      const resolved = theme === 'system' ? getSystemPreference() : theme;
      applyTheme(resolved);
    };

    apply();

    // quando o usuário escolheu 'system', precisamos reagir a mudanças na preferência
    let mq;
    if (theme === 'system' && window.matchMedia) {
      mq = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = () => apply();
      mq.addEventListener ? mq.addEventListener('change', handler) : mq.addListener(handler);
      return () => {
        mq.removeEventListener ? mq.removeEventListener('change', handler) : mq.removeListener(handler);
      };
    }
  }, [theme]);

  // setTheme que salva em localStorage e atualiza estado
  const setTheme = (t) => {
    try {
      localStorage.setItem(STORAGE_KEY, t);
    } catch (e) {
      // ignore
    }
    setThemeState(t);
  };

  const resolved = theme === 'system' ? getSystemPreference() : theme;
  const isDark = resolved === 'dark';

  const toggle = () => setTheme(isDark ? 'light' : 'dark');

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

// Botão Toggle: acessível, com ícones SVG e pequena animação via framer-motion
export function ThemeToggle({ size = 40 }) {
  const { isDark, toggle, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm">Tema</label>
      <div className="inline-flex items-center rounded-full bg-gray-200 dark:bg-gray-700 p-1">
        {/* Botão alternar light/dark */}
        <button
          aria-label={`Mudar para ${isDark ? 'claro' : 'escuro'}`}
          title={`Mudar para ${isDark ? 'claro' : 'escuro'}`}
          onClick={toggle}
          className="p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          style={{ width: size, height: size }}
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: isDark ? 40 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="flex items-center justify-center"
          >
            {isDark ? (
              // Lua
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size * 0.6} height={size * 0.6}>
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            ) : (
              // Sol
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size * 0.6} height={size * 0.6}>
                <path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.8 1.8-1.8zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zm7-18.99l-1.79 1.79 1.8 1.8 1.79-1.79-1.8-1.8zM17.24 19.16l1.8 1.79 1.79-1.8-1.79-1.79-1.8 1.8zM20 11v2h3v-2h-3zM12 6a6 6 0 100 12A6 6 0 0012 6z" />
              </svg>
            )}
          </motion.div>
        </button>

        {/* Menu rápido para selecionar: claro / escuro / sistema */}
        <select
          aria-label="Escolher tema"
          className="ml-2 bg-transparent text-sm focus:outline-none"
          onChange={(e) => setTheme(e.target.value)}
          defaultValue={localStorage.getItem(STORAGE_KEY) || 'system'}
        >
          <option value="light">Claro</option>
          <option value="dark">Escuro</option>
          <option value="system">Sistema</option>
        </select>
      </div>
    </div>
  );
}

// --- Exemplo de uso ---
// No seu index.jsx ou App.jsx envolva sua aplicação com <ThemeProvider>

/*
import React from 'react';
import ReactDOM from 'react-dom';
import { ThemeProvider, ThemeToggle } from './ThemeProviderAndToggle';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        <header className="p-6 flex justify-end">
          <ThemeToggle />
        </header>
        <main className="p-6">
          <h1 className="text-3xl font-bold">Exemplo: Modo Claro/Escuro</h1>
          <p className="mt-4">Este layout usa Tailwind e troca a classe 'dark' no elemento &lt;html&gt;.</p>
        </main>
      </div>
    </ThemeProvider>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
*/

// Observações:
// - Garanta que no seu Tailwind config você tenha 'darkMode: "class"'.
// - Se não usar Framer Motion, remova a importação e o <motion.div> (substitua por <div>).
// - Este padrão funciona bem com Next.js (coloque lógica de SSR para evitar 'flash' ou use script inline para aplicar tema antes do React carregar).
// - Para prevenir flash (FOUC) em Next.js, aplique script curto no _document.js que lê localStorage e adiciona a classe 'dark' imediatamente.

// Fim do arquivo
