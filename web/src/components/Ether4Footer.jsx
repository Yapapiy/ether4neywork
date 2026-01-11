import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Ether4Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] dark:bg-[#020617] text-white">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12 pt-16 md:pt-24 pb-12 md:pb-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-base">E4</span>
              </div>
              <span className="font-bold text-xl tracking-tight">
                Ether4 Network
              </span>
            </div>

            <p className="text-[#94A3B8] leading-relaxed">
              Transformando empresas através de soluções tecnológicas
              inovadoras. Conectamos o presente ao futuro com infraestrutura,
              desenvolvimento e consultoria de ponta.
            </p>

            {/* Social Media */}
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 bg-[#1E293B] hover:bg-[#334155] rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1E293B] hover:bg-[#334155] rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1E293B] hover:bg-[#334155] rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1E293B] hover:bg-[#334155] rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg mb-6">Serviços</h3>
            <nav className="space-y-3">
              <a
                href="#"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Infraestrutura e Redes
              </a>
              <a
                href="#"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Desenvolvimento Web
              </a>
              <a
                href="#"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Consultoria Tecnológica
              </a>
              <a
                href="#"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Suporte Técnico
              </a>
              <a
                href="#"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Segurança da Informação
              </a>
            </nav>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg mb-6">Links Rápidos</h3>
            <nav className="space-y-3">
              <a
                href="#about"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Sobre Nós
              </a>
              <a
                href="#services"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Nossos Serviços
              </a>
              <a
                href="#portfolio"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Portfólio
              </a>
              <a
                href="#contact"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Contacto
              </a>
              <a
                href="#"
                className="block text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Blog
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg mb-6">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin
                  size={20}
                  className="text-[#3B82F6] mt-0.5 flex-shrink-0"
                />
                <div>
                  <p className="text-[#94A3B8] leading-relaxed">
                    Av. Paulista, 1000 - 15º andar
                    <br />
                    Bela Vista, São Paulo - SP
                    <br />
                    CEP: 01310-100
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-[#10B981] flex-shrink-0" />
                <div>
                  <p className="text-[#94A3B8]">(11) 3000-4000</p>
                  <p className="text-[#94A3B8]">(11) 99999-9999</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-[#F59E0B] flex-shrink-0" />
                <div>
                  <p className="text-[#94A3B8]">contato@ether4network.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-[#1E293B] to-[#334155] rounded-2xl p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-semibold text-xl mb-2">
                Fique por Dentro das Novidades
              </h3>
              <p className="text-[#94A3B8]">
                Receba insights sobre tecnologia e atualizações dos nossos
                serviços.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 bg-[#0F172A] border border-[#334155] rounded-lg text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
              />
              <button className="bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white px-6 py-3 rounded-lg font-semibold hover:from-[#2563EB] hover:to-[#1E40AF] transition-all duration-200 whitespace-nowrap">
                Inscrever-se
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1E293B] pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-[#64748B] text-sm">
                © {currentYear} Ether4 Network. Todos os direitos reservados.
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 text-sm">
              <a
                href="#"
                className="text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Política de Privacidade
              </a>
              <a
                href="#"
                className="text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Termos de Serviço
              </a>
              <a
                href="#"
                className="text-[#94A3B8] hover:text-white transition-colors duration-200"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
