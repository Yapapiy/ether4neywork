"use client";

import { Target, Eye, Heart, Users, Award, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Ether4AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    {
      value: "500+",
      label: "Projetos Entregues",
      color: "#3B82F6",
    },
    {
      value: "98%",
      label: "Satisfação do Cliente",
      color: "#10B981",
    },
    {
      value: "15+",
      label: "Anos de Experiência",
      color: "#F59E0B",
    },
    {
      value: "24/7",
      label: "Suporte Disponível",
      color: "#EF4444",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Missão",
      description:
        "Conectar empresas ao futuro através de soluções tecnológicas inovadoras, seguras e eficientes.",
      color: "#3B82F6",
    },
    {
      icon: Eye,
      title: "Visão",
      description:
        "Ser a referência em transformação digital, criando um mundo mais conectado e tecnologicamente avançado.",
      color: "#10B981",
    },
    {
      icon: Heart,
      title: "Valores",
      description:
        "Inovação, confiabilidade, transparência e compromisso com a excelência em cada projeto.",
      color: "#F59E0B",
    },
  ];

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
      id="about"
      ref={sectionRef}
      className="relative bg-white dark:bg-[#0A0A0A] py-24 md:py-32 overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            linear-gradient(rgba(17, 24, 39, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(17, 24, 39, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 100% 100%, 80px 80px, 80px 80px",
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20 md:mb-24">
          {/* Left Column - Content */}
          <div className="lg:col-span-7">
            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-light text-[#111827] dark:text-white leading-tight mb-8">
                <span className="block text-4xl md:text-5xl lg:text-6xl">
                  Sobre a{" "}
                  <span className="bg-gradient-to-r from-[#3B82F6] via-[#10B981] to-[#F59E0B] bg-clip-text text-transparent font-medium">
                    Ether4
                  </span>
                </span>
                <span className="block text-3xl md:text-4xl lg:text-5xl mt-2">
                  Network
                </span>
              </h2>
            </div>

            <div
              className={`transition-all duration-1000 ease-out delay-300 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg md:text-xl leading-relaxed mb-6">
                A{" "}
                <strong className="text-[#111827] dark:text-white">
                  Ether4 Network
                </strong>{" "}
                é uma empresa moderna, confiável e especializada em tecnologia
                da informação, com foco em transformação digital e inovação.
              </p>

              <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg md:text-xl leading-relaxed mb-6">
                Fundada por profissionais experientes, oferecemos soluções
                completas em infraestrutura de redes, desenvolvimento web,
                consultoria tecnológica e suporte técnico especializado.
              </p>

              <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg md:text-xl leading-relaxed">
                Nossa abordagem combina conhecimento técnico avançado com
                atendimento personalizado, garantindo que cada cliente receba
                exatamente o que precisa para crescer no mercado digital.
              </p>
            </div>

            {/* Key differentials */}
            <div
              className={`flex flex-wrap gap-4 mt-8 transition-all duration-1000 ease-out delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-2 bg-[#3B82F6]/10 dark:bg-[#3B82F6]/20 rounded-full px-4 py-2">
                <Users size={16} className="text-[#3B82F6]" />
                <span className="text-[#111827] dark:text-white font-medium text-sm">
                  Equipe Certificada
                </span>
              </div>

              <div className="flex items-center gap-2 bg-[#10B981]/10 dark:bg-[#10B981]/20 rounded-full px-4 py-2">
                <Award size={16} className="text-[#10B981]" />
                <span className="text-[#111827] dark:text-white font-medium text-sm">
                  ISO 27001
                </span>
              </div>

              <div className="flex items-center gap-2 bg-[#F59E0B]/10 dark:bg-[#F59E0B]/20 rounded-full px-4 py-2">
                <Zap size={16} className="text-[#F59E0B]" />
                <span className="text-[#111827] dark:text-white font-medium text-sm">
                  Resposta Rápida
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="lg:col-span-5">
            <div
              className={`grid grid-cols-2 gap-6 transition-all duration-1000 ease-out delay-700 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              }`}
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="relative bg-gray-50 dark:bg-[#1F2937] rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <div
                    className="text-3xl md:text-4xl font-bold mb-2"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[#6B7280] dark:text-[#9CA3AF] text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div
          className={`transition-all duration-1000 ease-out delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-16 md:mb-20">
            <h3 className="font-light text-[#111827] dark:text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
              Nossa{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#10B981] bg-clip-text text-transparent font-medium">
                Essência
              </span>
            </h3>
            <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg leading-relaxed max-w-[600px] mx-auto">
              Os pilares que guiam nossa jornada e definem nosso compromisso com
              a excelência.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {values.map((value, index) => {
              const IconComponent = value.icon;

              return (
                <div
                  key={index}
                  className={`group bg-white dark:bg-[#1F2937] rounded-3xl p-8 border border-gray-100 dark:border-gray-700 text-center transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-xl ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{
                    transitionDelay: `${800 + index * 200}ms`,
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${value.color}15, ${value.color}25)`,
                    }}
                  >
                    <IconComponent size={32} style={{ color: value.color }} />
                  </div>

                  <h4 className="text-[#111827] dark:text-white font-semibold text-xl mb-4">
                    {value.title}
                  </h4>

                  <p className="text-[#6B7280] dark:text-[#9CA3AF] text-base leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
