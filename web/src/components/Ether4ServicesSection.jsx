"use client";

import { Network, Globe, Shield, Headphones, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Ether4ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
  const sectionRef = useRef(null);

  const services = [
    {
      id: "infrastructure",
      icon: Network,
      title: "Infraestrutura e Redes",
      description:
        "Instalação de redes LAN/WAN, fibra óptica, Wi-Fi e segurança.",
      details: [
        "Redes LAN/WAN corporativas",
        "Instalação de fibra óptica",
        "Wi-Fi empresarial",
        "Segurança de rede",
        "Cabeamento estruturado",
      ],
      color: {
        primary: "#3B82F6",
        secondary: "#1D4ED8",
        accent: "#60A5FA",
      },
    },
    {
      id: "development",
      icon: Globe,
      title: "Desenvolvimento Web",
      description: "Sites, sistemas e soluções digitais profissionais.",
      details: [
        "Websites responsivos",
        "Sistemas web customizados",
        "E-commerce avançado",
        "Apps mobile",
        "UX/UI Design",
      ],
      color: {
        primary: "#10B981",
        secondary: "#059669",
        accent: "#34D399",
      },
    },
    {
      id: "consulting",
      icon: Shield,
      title: "Consultoria Tecnológica",
      description:
        "Auditoria, segurança, transformação digital e planejamento.",
      details: [
        "Auditoria de TI",
        "Consultoria em segurança",
        "Transformação digital",
        "Planejamento estratégico",
        "Compliance e governança",
      ],
      color: {
        primary: "#F59E0B",
        secondary: "#D97706",
        accent: "#FBBF24",
      },
    },
    {
      id: "support",
      icon: Headphones,
      title: "Suporte Técnico",
      description: "Help desk, manutenção e monitoramento.",
      details: [
        "Help desk 24/7",
        "Manutenção preventiva",
        "Monitoramento remoto",
        "Backup e recovery",
        "Suporte especializado",
      ],
      color: {
        primary: "#EF4444",
        secondary: "#DC2626",
        accent: "#F87171",
      },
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
      id="services"
      ref={sectionRef}
      className="relative bg-gray-50 dark:bg-[#111827] py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, transparent 70%),
            linear-gradient(rgba(17, 24, 39, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(17, 24, 39, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: "cover, 100px 100px, 100px 100px",
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div
          className={`text-center mb-16 md:mb-20 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-light text-[#111827] dark:text-white leading-tight mb-6">
            <span className="block text-4xl md:text-5xl lg:text-6xl">
              Nossos{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#10B981] to-[#F59E0B] bg-clip-text text-transparent font-medium">
                Serviços
              </span>
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl mt-2">
              Especializados
            </span>
          </h2>

          <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg md:text-xl leading-relaxed max-w-[700px] mx-auto">
            Oferecemos soluções completas em tecnologia para acelerar o
            crescimento do seu negócio com inovação e eficiência.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-10">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isHovered = hoveredService === service.id;

            return (
              <div
                key={service.id}
                className={`group relative bg-white dark:bg-[#1F2937] rounded-3xl p-8 md:p-10 border border-gray-100 dark:border-gray-700 transition-all duration-500 ease-out cursor-pointer transform hover:scale-[1.02] hover:shadow-2xl ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                  boxShadow: isHovered
                    ? `0 20px 40px -12px ${service.color.primary}40`
                    : "0 10px 30px -5px rgba(0, 0, 0, 0.1)",
                }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 rounded-3xl transition-opacity duration-500 ${
                    isHovered ? "opacity-5" : "opacity-0"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${service.color.primary}20, ${service.color.secondary}20)`,
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6`}
                    style={{
                      background: isHovered
                        ? `linear-gradient(135deg, ${service.color.primary}, ${service.color.secondary})`
                        : `${service.color.primary}15`,
                    }}
                  >
                    <IconComponent
                      size={isHovered ? 36 : 32}
                      className="transition-all duration-500"
                      style={{
                        color: isHovered ? "white" : service.color.primary,
                      }}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-semibold text-xl md:text-2xl mb-4 transition-colors duration-300`}
                    style={{
                      color: isHovered ? service.color.primary : undefined,
                    }}
                  >
                    <span className="text-[#111827] dark:text-white group-hover:text-current">
                      {service.title}
                    </span>
                  </h3>

                  {/* Description */}
                  <p className="text-[#6B7280] dark:text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Details list */}
                  <ul className="space-y-2 mb-8">
                    {service.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className={`flex items-center text-sm md:text-base text-[#6B7280] dark:text-[#9CA3AF] transition-all duration-300 ${
                          isHovered ? "translate-x-1" : ""
                        }`}
                        style={{ transitionDelay: `${idx * 50}ms` }}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full mr-3 transition-colors duration-300`}
                          style={{
                            backgroundColor: isHovered
                              ? service.color.primary
                              : "#9CA3AF",
                          }}
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`group/btn flex items-center justify-between w-full bg-gray-50 dark:bg-[#374151] hover:bg-gray-100 dark:hover:bg-[#4B5563] rounded-2xl px-6 py-4 transition-all duration-300 transform hover:scale-[1.02]`}
                    style={{
                      backgroundColor: isHovered
                        ? `${service.color.primary}15`
                        : undefined,
                    }}
                  >
                    <span
                      className="font-semibold text-base transition-colors duration-300"
                      style={{
                        color: isHovered ? service.color.primary : undefined,
                      }}
                    >
                      <span className="text-[#111827] dark:text-white group-hover/btn:text-current">
                        Saiba Mais
                      </span>
                    </span>
                    <ArrowRight
                      size={20}
                      className="transition-all duration-300 transform group-hover/btn:translate-x-1"
                      style={{
                        color: isHovered ? service.color.primary : "#6B7280",
                      }}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div
          className={`text-center mt-16 md:mt-20 transition-all duration-1000 ease-out delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button className="bg-gradient-to-r from-[#3B82F6] to-[#10B981] text-white px-10 py-4 rounded-full font-semibold text-lg hover:from-[#2563EB] hover:to-[#059669] active:from-[#1D4ED8] active:to-[#047857] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]">
            Consulte Todos os Serviços
          </button>
        </div>
      </div>
    </section>
  );
}
