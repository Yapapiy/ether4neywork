"use client";

import { ExternalLink, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Ether4PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const sectionRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "Sistema de Gestão Hospitalar",
      category: "Desenvolvimento Web",
      description:
        "Plataforma completa para gestão hospitalar com módulos de pacientes, agenda e prontuários digitais.",
      image:
        "https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["React", "Node.js", "PostgreSQL"],
      color: "#3B82F6",
    },
    {
      id: 2,
      title: "Rede Corporativa Multinacional",
      category: "Infraestrutura",
      description:
        "Implementação de rede WAN/LAN com fibra óptica conectando 15 filiais em todo o país.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["Fibra Óptica", "Cisco", "Segurança"],
      color: "#10B981",
    },
    {
      id: 3,
      title: "E-commerce de Luxo",
      category: "Desenvolvimento Web",
      description:
        "Loja virtual premium com integração de pagamentos e sistema de gestão de estoque avançado.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["Next.js", "Stripe", "AWS"],
      color: "#F59E0B",
    },
    {
      id: 4,
      title: "Auditoria de Segurança TI",
      category: "Consultoria",
      description:
        "Análise completa de vulnerabilidades e implementação de políticas de segurança ISO 27001.",
      image:
        "https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["ISO 27001", "Compliance", "Pentest"],
      color: "#EF4444",
    },
    {
      id: 5,
      title: "App Mobile Fintech",
      category: "Desenvolvimento Mobile",
      description:
        "Aplicativo móvel para gestão financeira pessoal com IA para análise de gastos.",
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["React Native", "AI/ML", "FinTech"],
      color: "#8B5CF6",
    },
    {
      id: 6,
      title: "Datacenter Corporativo",
      category: "Infraestrutura",
      description:
        "Projeto completo de datacenter com alta disponibilidade e sistema de refrigeração inteligente.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["Datacenter", "99.9% Uptime", "Refrigeração"],
      color: "#06B6D4",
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
      id="portfolio"
      ref={sectionRef}
      className="relative bg-gray-50 dark:bg-[#111827] py-24 md:py-32 overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 30% 40%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 70% 80%, rgba(16, 185, 129, 0.3) 0%, transparent 50%),
            linear-gradient(rgba(17, 24, 39, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(17, 24, 39, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 100% 100%, 120px 120px, 120px 120px",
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
              Nosso{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#10B981] to-[#F59E0B] bg-clip-text text-transparent font-medium">
                Portfólio
              </span>
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl mt-2">
              de Projetos
            </span>
          </h2>

          <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg md:text-xl leading-relaxed max-w-[700px] mx-auto">
            Conheça alguns dos projetos que transformaram a realidade
            tecnológica de nossos clientes.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative bg-white dark:bg-[#1F2937] rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all duration-700 ease-out cursor-pointer transform hover:scale-[1.02] hover:shadow-2xl ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                boxShadow:
                  hoveredProject === project.id
                    ? `0 25px 50px -12px ${project.color}40`
                    : "0 10px 30px -5px rgba(0, 0, 0, 0.1)",
              }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    hoveredProject === project.id ? "opacity-40" : "opacity-20"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${project.color}60, ${project.color}20)`,
                  }}
                />

                {/* Hover overlay with icon */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                    hoveredProject === project.id
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95"
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm"
                    style={{ backgroundColor: `${project.color}90` }}
                  >
                    <ExternalLink size={24} className="text-white" />
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-sm"
                    style={{ backgroundColor: `${project.color}90` }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3
                  className={`font-semibold text-xl mb-3 transition-colors duration-300`}
                  style={{
                    color:
                      hoveredProject === project.id ? project.color : undefined,
                  }}
                >
                  <span className="text-[#111827] dark:text-white group-hover:text-current">
                    {project.title}
                  </span>
                </h3>

                <p className="text-[#6B7280] dark:text-[#9CA3AF] text-base leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`inline-block px-3 py-1 rounded-lg text-xs font-medium transition-colors duration-300`}
                      style={{
                        backgroundColor:
                          hoveredProject === project.id
                            ? `${project.color}15`
                            : "#F3F4F6",
                        color:
                          hoveredProject === project.id
                            ? project.color
                            : "#6B7280",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className="group/btn flex items-center justify-between w-full bg-gray-50 dark:bg-[#374151] hover:bg-gray-100 dark:hover:bg-[#4B5563] rounded-2xl px-6 py-4 transition-all duration-300"
                  style={{
                    backgroundColor:
                      hoveredProject === project.id
                        ? `${project.color}15`
                        : undefined,
                  }}
                >
                  <span
                    className="font-semibold text-base transition-colors duration-300"
                    style={{
                      color:
                        hoveredProject === project.id
                          ? project.color
                          : undefined,
                    }}
                  >
                    <span className="text-[#111827] dark:text-white group-hover/btn:text-current">
                      Ver Detalhes
                    </span>
                  </span>
                  <ArrowRight
                    size={20}
                    className="transition-all duration-300 transform group-hover/btn:translate-x-1"
                    style={{
                      color:
                        hoveredProject === project.id
                          ? project.color
                          : "#6B7280",
                    }}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div
          className={`text-center mt-16 md:mt-20 transition-all duration-1000 ease-out delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button className="bg-gradient-to-r from-[#3B82F6] to-[#10B981] text-white px-10 py-4 rounded-full font-semibold text-lg hover:from-[#2563EB] hover:to-[#059669] active:from-[#1D4ED8] active:to-[#047857] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center mx-auto gap-2">
            Ver Todo o Portfólio
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
