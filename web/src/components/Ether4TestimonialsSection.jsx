"use client";

import { Star, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Ether4TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const sectionRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: "Carlos Silva",
      position: "CTO",
      company: "TechCorp Solutions",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5,
      text: "A Ether4 Network transformou completamente nossa infraestrutura de TI. O projeto foi executado com excelência técnica e dentro do prazo. Nossa produtividade aumentou 300% após a implementação.",
      project: "Modernização de Datacenter",
      color: "#3B82F6",
    },
    {
      id: 2,
      name: "Ana Rodrigues",
      position: "Diretora de Operações",
      company: "MedHealth Group",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5,
      text: "O sistema de gestão desenvolvido pela equipe superou todas as nossas expectativas. A interface é intuitiva e as funcionalidades atendem perfeitamente às necessidades do nosso hospital.",
      project: "Sistema de Gestão Hospitalar",
      color: "#10B981",
    },
    {
      id: 3,
      name: "Roberto Fernandes",
      position: "CEO",
      company: "Luxury Fashion Brands",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5,
      text: "A consultoria de segurança da Ether4 foi fundamental para nossa compliance com normas internacionais. Profissionais altamente capacitados e metodologia impecável.",
      project: "Auditoria de Segurança ISO 27001",
      color: "#F59E0B",
    },
    {
      id: 4,
      name: "Marina Costa",
      position: "Head de TI",
      company: "Innovate Bank",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5,
      text: "O suporte 24/7 da Ether4 é excepcional. Nunca tivemos um downtime significativo desde que contratamos os serviços. A confiança é total.",
      project: "Suporte Técnico Especializado",
      color: "#EF4444",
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

  // Auto-advance testimonials
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isVisible, testimonials.length]);

  const currentTest = testimonials[currentTestimonial];

  return (
    <section
      ref={sectionRef}
      className="relative bg-white dark:bg-[#0A0A0A] py-24 md:py-32 overflow-hidden"
    >
      {/* Background "TESTIMONIALS" text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <div
          className="text-[#F8F9FA] dark:text-[#1F2937] opacity-40 dark:opacity-60 font-extralight whitespace-nowrap"
          style={{
            fontSize: "clamp(6rem, 12vw, 16rem)",
            letterSpacing: "0.2em",
          }}
        >
          DEPOIMENTOS
        </div>
      </div>

      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, transparent 70%),
            linear-gradient(rgba(17, 24, 39, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(17, 24, 39, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: "cover, 120px 120px, 120px 120px",
        }}
      />

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Main testimonial */}
        <div
          className={`text-center transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Profile image */}
          <div className="mb-8 md:mb-10">
            <div
              className="relative mx-auto w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden transition-all duration-700"
              style={{
                boxShadow: `0 20px 40px -12px ${currentTest.color}40`,
              }}
            >
              <img
                src={currentTest.image}
                alt={`Foto de ${currentTest.name}`}
                className="w-full h-full object-cover"
              />

              {/* Gradient border */}
              <div
                className="absolute inset-0 rounded-full border-4"
                style={{
                  borderImage: `linear-gradient(135deg, ${currentTest.color}, ${currentTest.color}80) 1`,
                  borderImageSlice: 1,
                }}
              />
            </div>
          </div>

          {/* Quote icon */}
          <div className="mb-8">
            <div
              className="w-16 h-16 mx-auto rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${currentTest.color}15` }}
            >
              <Quote size={32} style={{ color: currentTest.color }} />
            </div>
          </div>

          {/* Testimonial text */}
          <div className="mb-8 md:mb-10">
            <p className="text-[#111827] dark:text-white text-lg md:text-xl lg:text-2xl leading-relaxed font-light">
              "{currentTest.text}"
            </p>
          </div>

          {/* Star rating */}
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(currentTest.rating)].map((_, i) => (
              <Star
                key={i}
                size={20}
                className="transition-all duration-300"
                style={{ color: currentTest.color }}
                fill="currentColor"
              />
            ))}
          </div>

          {/* Author info */}
          <div className="mb-8">
            <h4
              className="font-semibold text-xl md:text-2xl mb-1"
              style={{ color: currentTest.color }}
            >
              {currentTest.name}
            </h4>
            <p className="text-[#6B7280] dark:text-[#9CA3AF] text-base md:text-lg">
              {currentTest.position} • {currentTest.company}
            </p>
            <p className="text-[#9CA3AF] dark:text-[#6B7280] text-sm mt-2">
              {currentTest.project}
            </p>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? "scale-125"
                    : "scale-100 hover:scale-110"
                }`}
                style={{
                  backgroundColor:
                    index === currentTestimonial
                      ? currentTest.color
                      : "#D1D5DB",
                }}
                onClick={() => setCurrentTestimonial(index)}
                aria-label={`Ver depoimento de ${testimonials[index].name}`}
              />
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div
          className={`mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 dark:border-gray-800 pt-12 transition-all duration-1000 ease-out delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#3B82F6] mb-2">
              98%
            </div>
            <div className="text-[#6B7280] dark:text-[#9CA3AF] text-sm font-medium">
              Satisfação do Cliente
            </div>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#10B981] mb-2">
              500+
            </div>
            <div className="text-[#6B7280] dark:text-[#9CA3AF] text-sm font-medium">
              Projetos Entregues
            </div>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#F59E0B] mb-2">
              15+
            </div>
            <div className="text-[#6B7280] dark:text-[#9CA3AF] text-sm font-medium">
              Anos de Experiência
            </div>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#EF4444] mb-2">
              24/7
            </div>
            <div className="text-[#6B7280] dark:text-[#9CA3AF] text-sm font-medium">
              Suporte Ativo
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
