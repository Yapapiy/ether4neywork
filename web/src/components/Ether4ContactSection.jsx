"use client";

import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Ether4ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Olá! Gostaria de solicitar um orçamento para serviços da Ether4 Network.",
    );
    window.open(`https://wa.me/5511999999999?text=${message}`, "_blank");
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-gray-50 dark:bg-[#111827] py-24 md:py-32 overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 40% 60%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.3) 0%, transparent 50%),
            linear-gradient(rgba(17, 24, 39, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(17, 24, 39, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 100% 100%, 100px 100px, 100px 100px",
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
              Entre em{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#10B981] to-[#F59E0B] bg-clip-text text-transparent font-medium">
                Contacto
              </span>
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl mt-2">
              Conosco
            </span>
          </h2>

          <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg md:text-xl leading-relaxed max-w-[700px] mx-auto">
            Estamos prontos para transformar a realidade tecnológica da sua
            empresa. Fale conosco e solicite seu orçamento personalizado.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div
              className={`bg-white dark:bg-[#1F2937] rounded-3xl p-8 md:p-10 border border-gray-100 dark:border-gray-700 transition-all duration-1000 ease-out ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
            >
              <h3 className="font-semibold text-2xl md:text-3xl text-[#111827] dark:text-white mb-8">
                Solicitar Orçamento
              </h3>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#374151] dark:text-[#D1D5DB] mb-2"
                    >
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#374151] text-[#111827] dark:text-white placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#374151] dark:text-[#D1D5DB] mb-2"
                    >
                      E-mail
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#374151] text-[#111827] dark:text-white placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
                      placeholder="seu@email.com"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#374151] dark:text-[#D1D5DB] mb-2"
                    >
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#374151] text-[#111827] dark:text-white placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200"
                      placeholder="(11) 99999-9999"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#374151] dark:text-[#D1D5DB] mb-2"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#374151] text-[#111827] dark:text-white placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Descreva seu projeto ou necessidade..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-[#2563EB] hover:to-[#1E40AF] active:from-[#1D4ED8] active:to-[#1E3A8A] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Enviar Mensagem
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-white" />
                  </div>
                  <h4 className="font-semibold text-xl text-[#111827] dark:text-white mb-2">
                    Mensagem Enviada!
                  </h4>
                  <p className="text-[#6B7280] dark:text-[#9CA3AF]">
                    Obrigado pelo contato. Responderemos em breve.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-5">
            <div
              className={`space-y-8 transition-all duration-1000 ease-out delay-300 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              }`}
            >
              {/* Contact Cards */}
              <div className="space-y-6">
                {/* Address */}
                <div className="bg-white dark:bg-[#1F2937] rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#3B82F6]/10 dark:bg-[#3B82F6]/20 rounded-xl flex items-center justify-center">
                      <MapPin size={24} className="text-[#3B82F6]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-[#111827] dark:text-white mb-2">
                        Nosso Escritório
                      </h4>
                      <p className="text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
                        Av. Paulista, 1000 - 15º andar
                        <br />
                        Bela Vista, São Paulo - SP
                        <br />
                        CEP: 01310-100
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-white dark:bg-[#1F2937] rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#10B981]/10 dark:bg-[#10B981]/20 rounded-xl flex items-center justify-center">
                      <Phone size={24} className="text-[#10B981]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-[#111827] dark:text-white mb-2">
                        Telefone
                      </h4>
                      <p className="text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
                        (11) 3000-4000
                        <br />
                        (11) 99999-9999
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-white dark:bg-[#1F2937] rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#F59E0B]/10 dark:bg-[#F59E0B]/20 rounded-xl flex items-center justify-center">
                      <Mail size={24} className="text-[#F59E0B]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-[#111827] dark:text-white mb-2">
                        E-mail
                      </h4>
                      <p className="text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
                        contato@ether4network.com
                        <br />
                        vendas@ether4network.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-br from-[#10B981] to-[#059669] rounded-2xl p-6 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <MessageCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Atendimento Rápido
                    </h4>
                    <p className="text-white/90 text-sm">
                      Fale conosco pelo WhatsApp
                    </p>
                  </div>
                </div>

                <button
                  onClick={openWhatsApp}
                  className="w-full bg-white/20 hover:bg-white/30 active:bg-white/40 backdrop-blur-sm rounded-xl px-6 py-3 font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Iniciar Conversa
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
