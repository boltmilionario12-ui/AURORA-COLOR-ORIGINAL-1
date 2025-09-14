import React from 'react';
import { Download, CheckCircle, FileText, Palette, Users, BookOpen } from 'lucide-react';

const ProductVolume1 = () => {
  const features = [
    '20 histórias do Antigo Testamento',
    'Formato PDF A4 com margens para impressão',
    'Traços grossinhos (fáceis para crianças)',
    'Borda decorativa em cada página',
    '1 página = 1 história + versículo simples'
  ];

  const stories = [
    'Criação', 'Arca de Noé', 'Abraão', 'José do Egito', 'Moisés',
    'Maná no deserto', 'Sarça Ardente', 'Mar Vermelho', '10 Mandamentos',
    'Jacó', 'Rute', 'Davi & Golias', 'Samuel', 'Elias', 'Jonas', 'Daniel'
  ];

  const includes = [
    { icon: CheckCircle, text: 'Checklist "como apresentar a história"' },
    { icon: Palette, text: 'Mini guia de materiais (canetinha, lápis, giz)' },
    { icon: Users, text: 'Sugestões de conversa pós-colorir' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-marfim to-areia-aconchego">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-ceu-paz text-carvao-suave px-6 py-2 rounded-full font-semibold mb-4">
            ✨ Disponível agora - Download imediato
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-carvao-suave mb-6">
            Volume 1 já disponível
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comece hoje mesmo sua jornada de colorir as escrituras em família
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Product mockup */}
          <div className="relative">
            <div className="bg-marfim rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300 border-2 border-areia-aconchego">
              <div className="aspect-[3/4] bg-gradient-to-br from-areia-aconchego to-lavanda-esperanca/30 rounded-2xl border-4 border-dashed border-oliva-vida/40 flex flex-col items-center justify-center space-y-6">
                <img 
                  src="https://i.ibb.co/fJ0vshf/Chat-GPT-Image-18-de-ago-de-2025-20-18-15.png" 
                  alt="Chat-GPT-Image-18-de-ago-de-2025-20-18-15"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-coral-acolhimento text-carvao-suave px-4 py-2 rounded-full font-bold text-sm shadow-lg animate-pulse">
              DOWNLOAD IMEDIATO
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-carvao-suave mb-4">Conteúdo completo:</h3>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-oliva-vida mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-carvao-suave mb-4">Histórias incluídas:</h3>
              <div className="grid grid-cols-2 gap-2">
                {stories.map((story, index) => (
                  <div key={index} className="bg-lavanda-esperanca/20 border border-lavanda-esperanca/40 rounded-lg p-3 text-carvao-suave text-sm">
                    {story}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-carvao-suave mb-4">Inclui também:</h3>
              <div className="space-y-4">
                {includes.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-coral-acolhimento rounded-full flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-carvao-suave" />
                    </div>
                    <span className="text-slate-600">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <a href="https://pay.kiwify.com.br/ASqBbQ2" target="_blank" rel="noopener noreferrer" className="w-full py-4 bg-oliva-vida hover:bg-oliva-vida-dark text-marfim font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center block">
              <Download className="inline w-5 h-5 mr-2" />
              Baixar Volume 1
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductVolume1;