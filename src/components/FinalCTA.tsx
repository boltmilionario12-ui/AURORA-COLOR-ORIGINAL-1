import React, { useState } from 'react';
import { Heart, Download, Mail, Gift } from 'lucide-react';

const FinalCTA = () => {
  const [email, setEmail] = useState('');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log('Email submitted:', email);
    setEmail('');
    alert('Obrigado! Você receberá as 3 páginas grátis no seu email.');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-oliva-vida/20 via-lavanda-esperanca/30 to-coral-acolhimento/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Heart className="w-16 h-16 text-coral-acolhimento mx-auto mb-6" />
          <h2 className="text-4xl md:text-6xl font-bold text-carvao-suave mb-6">
            Transforme minutos em{' '}
            <span className="bg-gradient-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">
              memórias eternas
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            Em poucos minutos por dia, você cria um hábito de fé, conversa e carinho 
            que as crianças vão lembrar para sempre — e os adultos também.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Main CTA */}
          <div className="space-y-6">
            <a href="https://pay.kiwify.com.br/4UR42Hr" target="_blank" rel="noopener noreferrer" className="w-full py-5 bg-oliva-vida hover:bg-oliva-vida-dark text-marfim font-bold text-xl rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center block">
              <Gift className="inline w-6 h-6 mr-2" />
              Levar a Trilogia completa
            </a>
            
            <div className="text-center">
              <div className="text-slate-500 text-sm mb-2">ou</div>
            </div>
          </div>

          {/* Right - Lead magnet */}
          <div className="bg-marfim/80 backdrop-blur-md border border-areia-aconchego rounded-3xl p-8">
            <div className="text-center mb-6">
              <Download className="w-12 h-12 text-mel-providencia mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-carvao-suave mb-2">
                Experimente grátis
              </h3>
              <p className="text-slate-600">
                Baixe 1 páginas para colorir e veja como funciona
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail"
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-xl border border-areia-aconchego focus:ring-2 focus:ring-ceu-paz-dark focus:outline-none text-carvao-suave"
                  required
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-4 bg-ceu-paz hover:bg-ceu-paz-dark text-carvao-suave font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Baixar 1 páginas grátis
              </button>
            </form>

            <p className="text-xs text-slate-500 text-center mt-4">
              Sem spam. Apenas conteúdo útil para sua família.
            </p>
          </div>
        </div>

        {/* Bottom message */}
        <div className="text-center mt-16">
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Milhares de famílias já estão criando momentos especiais. 
            <br />
            <span className="font-semibold text-carvao-suave">Seja a próxima! ✨</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;