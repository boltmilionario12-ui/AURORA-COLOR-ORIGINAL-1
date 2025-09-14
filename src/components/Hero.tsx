import React from 'react';
import { Download, Star, Shield, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-ceu-paz to-mel-providencia overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-coral-acolhimento/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-lavanda-esperanca/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-marfim/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-6 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-carvao-suave leading-tight">
                Colorir a Bíblia em{' '}
                <span className="bg-gradient-to-r from-green-600 to-red-500 bg-clip-text text-transparent">
                  família
                </span>
                <br />
                <span className="text-2xl md:text-4xl text-slate-700">
                  do Antigo ao Novo Testamento
                </span>
              </h1>
              
              <p className="text-xl text-slate-600 max-w-2xl">
                Histórias bíblicas fofas no estilo Bobbie, versículos simples e atividades 
                que aproximam crianças e adultos.
              </p>
            </div>

            {/* Value bullets */}
            <div className="space-y-4">
              {[
                { icon: Users, text: 'Conexão real longe das telas' },
                { icon: Star, text: 'Memorização de versículos de forma lúdica' },
                { icon: Shield, text: 'Bem-estar criativo para crianças e adultos' }
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-oliva-vida flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-marfim" />
                  </div>
                  <span className="text-lg text-carvao-suave">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://pay.kiwify.com.br/ASqBbQ2" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-oliva-vida hover:bg-oliva-vida-dark text-marfim font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center">
                <Download className="inline w-5 h-5 mr-2" />
                Quero o Volume 1 agora
              </a>
              
              <a href="https://pay.kiwify.com.br/4UR42Hr" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-mel-providencia hover:bg-yellow-500 text-carvao-suave font-semibold rounded-xl transition-all duration-300 text-center">
                Garantir a Trilogia com bônus
              </a>
            </div>
          </div>

          {/* Right Content - Mockup */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main mockup placeholder */}
              <div className="bg-marfim rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300 border-2 border-areia-aconchego">
                <div className="aspect-[3/4] rounded-xl overflow-hidden">
                  <img 
                    src="https://i.ibb.co/fJ0vshf/Chat-GPT-Image-18-de-ago-de-2025-20-18-15.png" 
                    alt="Chat-GPT-Image-18-de-ago-de-2025-20-18-15"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-coral-acolhimento text-carvao-suave px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                PDF A4 pronto para imprimir
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-coral-acolhimento text-carvao-suave px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                Versículos NTLH/NVT
              </div>
            </div>

            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-lavanda-esperanca/20 to-coral-acolhimento/20 rounded-3xl blur-xl transform -rotate-6"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;