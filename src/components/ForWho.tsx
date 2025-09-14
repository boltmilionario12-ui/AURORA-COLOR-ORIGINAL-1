import React from 'react';
import { Home, School, Heart, MessageCircle, Focus, Clock } from 'lucide-react';

const ForWho = () => {
  const useCases = [
    {
      icon: Home,
      title: 'Pais e filhos colorindo após a leitura do dia',
      description: 'Momento especial de conexão familiar'
    },
    {
      icon: School,
      title: 'Professores de EBD usando como atividade de fixação',
      description: 'Ferramenta pedagógica eficaz'
    },
    {
      icon: Heart,
      title: 'Adultos colorindo para relaxar (autocuidado)',
      description: 'Terapia criativa e espiritual'
    }
  ];

  const results = [
    { icon: Clock, text: 'Mais tempo de qualidade' },
    { icon: Focus, text: 'Maior foco e concentração' },
    { icon: MessageCircle, text: 'Conversas sobre fé e valores' },
    { icon: Heart, text: 'Memorização natural dos versículos' }
  ];

  return (
    <section className="py-20 bg-areia-aconchego">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-carvao-suave mb-6">
            Feito para{' '}
            <span className="bg-gradient-to-r from-green-600 to-red-500 bg-clip-text text-transparent">
              lares, escolas e ministérios
            </span>
            {' '}infantis
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Transforme momentos cotidianos em experiências de fé e aprendizado
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {useCases.map((useCase, index) => (
            <div key={index} className="bg-marfim rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-areia-aconchego">
              <div className="w-16 h-16 bg-oliva-vida rounded-2xl flex items-center justify-center mb-6">
                <useCase.icon className="w-8 h-8 text-marfim" />
              </div>
              <h3 className="text-xl font-semibold text-carvao-suave mb-3">{useCase.title}</h3>
              <p className="text-slate-600">{useCase.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-marfim rounded-3xl p-12 shadow-xl border border-areia-aconchego">
          <h3 className="text-3xl font-bold text-center text-carvao-suave mb-8">
            Resultados que você vai ver
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((result, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-gradient-to-r from-lavanda-esperanca/20 to-coral-acolhimento/20 rounded-xl">
                <div className="w-10 h-10 bg-oliva-vida rounded-full flex items-center justify-center">
                  <result.icon className="w-5 h-5 text-marfim" />
                </div>
                <span className="font-medium text-carvao-suave">{result.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForWho;