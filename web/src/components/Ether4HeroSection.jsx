"use client";

import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Ether4HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-white dark:bg-[#0A0A0A] overflow-hidden min-h-[90vh] flex items-center"
    >
      {/* Animated Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(16, 185, 129, 0.15) 0%, transparent 50%),
            linear-gradient(rgba(17, 24, 39, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(17, 24, 39, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 100% 100%, 60px 60px, 60px 60px",
          animation: isVisible ? "gridFloat 20s ease-in-out infinite" : "none",
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h1 className="font-light text-[#111827] dark:text-white leading-tight mb-6">
                <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                  Tecnologia
                </span>
                <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                  que{" "}
                  <span className="bg-gradient-to-r from-[#3B82F6] via-[#10B981] to-[#3B82F6] bg-clip-text text-transparent font-medium">
                    Conecta
                  </span>
                </span>
                <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                  o{" "}
                  <span className="bg-gradient-to-r from-[#10B981] via-[#F59E0B] to-[#EF4444] bg-clip-text text-transparent font-medium">
                    Futuro
                  </span>
                </span>
              </h1>
            </div>

            <div
              className={`transition-all duration-1000 ease-out delay-300 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <p className="font-light text-[#6B7280] dark:text-[#9CA3AF] text-lg md:text-xl lg:text-2xl leading-relaxed max-w-[600px] mb-10 mx-auto lg:mx-0">
                Soluções em redes, desenvolvimento digital e consultoria
                tecnológica para empresas que buscam inovação e excelência.
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start transition-all duration-1000 ease-out delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <button className="group bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white px-8 py-4 rounded-full font-semibold text-base hover:from-[#2563EB] hover:to-[#1E40AF] active:from-[#1D4ED8] active:to-[#1E3A8A] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center">
                Nossos Serviços
                <ArrowRight
                  size={20}
                  className="ml-2 group-hover:translate-x-1 transition-transform duration-200"
                />
              </button>

              <button className="group bg-transparent border-2 border-[#3B82F6] text-[#3B82F6] dark:text-[#60A5FA] dark:border-[#60A5FA] px-8 py-4 rounded-full font-semibold text-base hover:bg-[#3B82F6] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center">
                <Play
                  size={20}
                  className="mr-2 group-hover:scale-110 transition-transform duration-200"
                />
                Fale Conosco
              </button>
            </div>
          </div>

          {/* Right Column - Tech Visualization */}
          <div className="lg:col-span-5 relative">
            <div
              className={`transition-all duration-1200 ease-out delay-700 ${
                isVisible
                  ? "opacity-100 translate-x-0 rotate-0"
                  : "opacity-0 translate-x-8 rotate-12"
              }`}
            >
              <div className="relative aspect-square max-w-[500px] mx-auto">
                {/* Main tech image */}
                <div className="relative w-full h-full rounded-[60px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                    alt="Rede de fibra óptica e tecnologia de datacenter"
                    className="w-full h-full object-cover"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/20 via-transparent to-[#10B981]/20"></div>
                </div>

                {/* Floating tech badges */}
                <div
                  className={`absolute -top-6 -left-6 bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 rounded-2xl p-4 shadow-xl transition-all duration-1000 ease-out delay-1000 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-4"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">5G</span>
                    </div>
                    <div>
                      <p className="text-[#111827] dark:text-white font-semibold text-sm">
                        Ultra Velocidade
                      </p>
                      <p className="text-[#6B7280] dark:text-[#9CA3AF] text-xs">
                        1Gb/s+
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`absolute -bottom-6 -right-6 bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 rounded-2xl p-4 shadow-xl transition-all duration-1000 ease-out delay-1200 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">24/7</span>
                    </div>
                    <div>
                      <p className="text-[#111827] dark:text-white font-semibold text-sm">
                        Suporte
                      </p>
                      <p className="text-[#6B7280] dark:text-[#9CA3AF] text-xs">
                        Sempre ativo
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`absolute top-1/2 -left-8 transform -translate-y-1/2 bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 rounded-2xl p-4 shadow-xl transition-all duration-1000 ease-out delay-1400 ${
                    isVisible
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-4"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">AI</span>
                    </div>
                    <div>
                      <p className="text-[#111827] dark:text-white font-semibold text-sm">
                        Inteligência
                      </p>
                      <p className="text-[#6B7280] dark:text-[#9CA3AF] text-xs">
                        Automatizada
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes gridFloat {
          0%,
          100% {
            background-position: 0% 0%, 100% 100%, 0px 0px, 0px 0px;
          }
          25% {
            background-position: 100% 0%, 0% 100%, 30px 0px, 0px 30px;
          }
          50% {
            background-position: 100% 100%, 0% 0%, 60px 30px, 30px 60px;
          }
          75% {
            background-position: 0% 100%, 100% 0%, 30px 60px, 60px 30px;
          }
        }
      `}</style>
    </section>
  );
}
