import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Ether4Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-md h-[70px] border-b border-gray-100 dark:border-gray-800">
        <div className="h-full max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E4</span>
              </div>
              <span className="text-[#111827] dark:text-white font-bold text-xl tracking-tight">
                Ether4 Network
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            <a
              href="#"
              className="text-[#111827] dark:text-white font-medium text-sm hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
            >
              Home
            </a>
            <a
              href="#services"
              className="text-[#111827] dark:text-white font-medium text-sm hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
            >
              Serviços
            </a>
            <a
              href="#about"
              className="text-[#111827] dark:text-white font-medium text-sm hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
            >
              Sobre
            </a>
            <a
              href="#portfolio"
              className="text-[#111827] dark:text-white font-medium text-sm hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
            >
              Portfólio
            </a>
            <a
              href="#contact"
              className="text-[#111827] dark:text-white font-medium text-sm hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
            >
              Contacto
            </a>
          </nav>

          {/* Right Section - CTA Button */}
          <button className="hidden lg:block bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white px-6 xl:px-8 py-3 rounded-full font-semibold text-sm hover:from-[#2563EB] hover:to-[#1E40AF] active:from-[#1D4ED8] active:to-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 dark:focus:ring-offset-[#0A0A0A] transition-all duration-200 shadow-lg hover:shadow-xl">
            Solicitar Orçamento
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#111827] dark:text-white hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-[#0A0A0A] border-b border-gray-100 dark:border-gray-800 shadow-lg">
            <nav className="px-6 py-4 space-y-4">
              <a
                href="#"
                className="block text-[#111827] dark:text-white font-medium text-base hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#services"
                className="block text-[#111827] dark:text-white font-medium text-base hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Serviços
              </a>
              <a
                href="#about"
                className="block text-[#111827] dark:text-white font-medium text-base hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sobre
              </a>
              <a
                href="#portfolio"
                className="block text-[#111827] dark:text-white font-medium text-base hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Portfólio
              </a>
              <a
                href="#contact"
                className="block text-[#111827] dark:text-white font-medium text-base hover:text-[#3B82F6] dark:hover:text-[#60A5FA] transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contacto
              </a>
              <button className="w-full bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white px-6 py-3 rounded-full font-semibold text-sm mt-4">
                Solicitar Orçamento
              </button>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
