import React from 'react';
import { Clock, Gift, Star, BookOpen, Heart, Users } from 'lucide-react';

const PreSale = () => {
  const volumes = [
    {
      title: 'Volume 2 — Novo Testamento',
      content: 'Nascimento de Jesus, primeiros milagres, Sermão do Monte, amigos de Jesus, Última Ceia, Ressurreição',
      stories: '20 histórias selecionadas',
      icon: Star,
      color: 'from-ceu-paz to-ceu-paz-dark'
    },
    {
      title: 'Edição Especial — Parábolas',
      content: 'Semeador, Bom Samaritano, Ovelha Perdida, Filho Pródigo e muito mais',
      stories: '20 parábolas',
      icon: Heart,
      color: 'from-lavanda-esperanca to-coral-acolhimento'
    }
  ];

  const bonuses = [
    { icon: BookOpen, text: 'Devocional "7 Dias Colorindo a Fé" (PDF)' },
    { icon: Gift, text: 'Cartões de versículos para recortar' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-ceu-paz/10 via-marfim to-lavanda-esperanca/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-coral-acolhimento text-carvao-suave px-6 py-2 rounded-full font-semibold mb-4">
            🚀 Pré-venda com bônus exclusivos
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-carvao-suave mb-6">
            Garanta a{' '}
            <span className="bg-gradient-to-r from-green-600 to-red-500 bg-clip-text text-transparent">
              Trilogia
            </span>
            {' '}e receba novos volumes automaticamente
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Complete sua jornada bíblica com os próximos volumes + bônus exclusivos
          </p>
        </div>

        {/* Volumes */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {volumes.map((volume, index) => (
            <div key={index} className="bg-marfim rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-transparent hover:border-lavanda-esperanca">
              <div className={`w-16 h-16 bg-gradient-to-r ${volume.color} rounded-2xl flex items-center justify-center mb-6`}>
                <volume.icon className="w-8 h-8 text-marfim" />
              </div>
              
              <h3 className="text-2xl font-bold text-carvao-suave mb-4">{volume.title}</h3>
              <p className="text-slate-600 mb-4">{volume.content}</p>
              
              <div className="inline-block bg-areia-aconchego px-4 py-2 rounded-full text-sm font-semibold text-carvao-suave">
                {volume.stories}
              </div>
            </div>
          ))}
        </div>

        {/* Bonuses */}
        <div className="bg-gradient-to-r from-mel-providencia to-coral-acolhimento rounded-3xl p-12 text-carvao-suave mb-12">
          <div className="text-center mb-8">
            <Gift className="w-16 h-16 mx-auto mb-4 text-carvao-suave" />
            <h3 className="text-3xl font-bold mb-4">Bônus exclusivos da pré-venda</h3>
            <p className="text-slate-700 text-lg">Apenas no combo - não vendidos separadamente</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {bonuses.map((bonus, index) => (
              <div key={index} className="bg-marfim/20 backdrop-blur-sm border border-marfim/40 rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-oliva-vida rounded-full flex items-center justify-center mx-auto mb-4">
                  <bonus.icon className="w-6 h-6 text-marfim" />
                </div>
                <p className="font-semibold">{bonus.text}</p>
              </div>
            ))}
            <div className="bg-marfim/20 backdrop-blur-sm border border-marfim/40 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-coral-acolhimento rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-6 h-6 text-carvao-suave" />
              </div>
              <p className="font-semibold">E muito mais surpresas!</p>
            </div>
          </div>
        </div>

        {/* Countdown */}
        <div className="text-center mb-8">
          <div className="inline-block bg-coral-acolhimento text-carvao-suave px-6 py-3 rounded-full font-bold mb-4">
            <Clock className="inline w-5 h-5 mr-2" />
            Oferta termina em: 3 dias, 14h, 32min
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="https://pay.kiwify.com.br/4UR42Hr" target="_blank" rel="noopener noreferrer" className="inline-block px-12 py-5 bg-oliva-vida hover:bg-oliva-vida-dark text-marfim font-bold text-xl rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <Gift className="inline w-6 h-6 mr-2" />
            Quero garantir os 3 com bônus
          </a>
          <p className="text-sm text-slate-500 mt-4">Receba o Volume 1 hoje + os próximos automaticamente</p>
        </div>
      </div>
    </section>
  );
};

export default PreSale;