import React from 'react';
import { CheckCircle, Star, Download, Heart, BookOpen, Sparkles } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Volume 1',
      subtitle: 'Antigo Testamento - Disponível hoje',
      price: 'R$ 19,90',
      originalPrice: null,
      popular: false,
      description: 'Licença familiar (até 10 cópias)',
      features: [
        '20 histórias do Antigo Testamento',
        'PDF A4 pronto para imprimir',
        'Download imediato',
        'Versículos NTLH/NVT',
        'Traços grossinhos para crianças',
      ],
      cta: 'Quero o Volume 1 agora',
      ctaVariant: 'outline',
      icon: Download
    },
    {
      name: 'Volume 2',
      subtitle: 'Novo Testamento - Pré-venda',
      price: 'R$ 19,90',
      originalPrice: null,
      popular: false,
      description: 'Licença familiar (até 10 cópias)',
      features: [
        '20 histórias do Novo Testamento',
        'Nascimento de Jesus',
        'Primeiros milagres',
        'Sermão do Monte',
        'Última Ceia e Ressurreição',
      ],
      cta: 'Garantir Volume 2',
      ctaVariant: 'outline',
      icon: Heart
    },
    {
      name: 'Volume Especial',
      subtitle: 'Parábolas - Pré-venda',
      price: 'R$ 24,90',
      originalPrice: null,
      popular: false,
      description: 'Licença familiar (até 10 cópias)',
      features: [
        '20 parábolas selecionadas',
        'Semeador, Bom Samaritano',
        'Ovelha Perdida, Filho Pródigo',
        'E muito mais',
        'Histórias de ensinamento',
      ],
      cta: 'Garantir Volume Especial',
      ctaVariant: 'outline',
      icon: Sparkles
    },
    {
      name: 'Trilogia Gospel',
      subtitle: 'Mais vendido - Pré-venda',
      price: 'R$ 47',
      originalPrice: 'R$ 64,7',
      popular: true,
      description: 'Licença familiar + uso educacional (até 30 cópias por turma)',
      features: [
        'Volume 1 (download imediato)',
        'Volume 2 - Novo Testamento',
        'Volume Especial - Parábolas',
        'Devocional "7 Dias Colorindo a Fé"',
        'Cartões de versículos para recortar',
      ],
      cta: 'Garantir Trilogia & Bônus',
      ctaVariant: 'primary',
      savings: 'Economize R$ 17,70',
      icon: BookOpen
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-ceu-paz/20 via-lavanda-esperanca/10 to-areia-aconchego">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-carvao-suave mb-6">
            Escolha seu{' '}
            <span className="bg-gradient-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">
              acesso
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            PDF imediato, pagamento seguro, acesso por e-mail
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`relative bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 ${
              plan.popular ? 'border-4 border-mel-providencia xl:col-span-1' : 'border border-areia-aconchego'
            }`}>
              
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-mel-providencia to-coral-acolhimento text-carvao-suave text-center py-3 font-bold">
                  <Star className="inline w-5 h-5 mr-2" />
                  MAIS VENDIDO
                </div>
              )}
              
              <div className={`p-6 ${plan.popular ? 'pt-16' : ''}`}>
                <div className="text-center mb-6">
                  <div className="flex justify-center mb-4">
                    <plan.icon className={`w-12 h-12 ${
                      index === 0 ? 'text-ceu-paz-dark' :
                      index === 1 ? 'text-coral-acolhimento' :
                      index === 2 ? 'text-lavanda-esperanca' :
                      'text-mel-providencia'
                    }`} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-carvao-suave mb-2">{plan.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{plan.subtitle}</p>
                  
                  <div className="mb-4">
                    {plan.originalPrice && (
                      <div className="text-lg text-slate-500 line-through mb-1">{plan.originalPrice}</div>
                    )}
                    <div className="text-3xl font-bold text-carvao-suave">{plan.price}</div>
                    {plan.savings && (
                      <div className="text-oliva-vida font-semibold text-sm mt-2">{plan.savings}</div>
                    )}
                  </div>
                  
                  <p className="text-slate-600 text-xs">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-oliva-vida mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href={
                  index === 0 ? 'https://pay.kiwify.com.br/ASqBbQ2' :
                  index === 1 ? 'https://pay.kiwify.com.br/ryGX7kD' :
                  index === 2 ? 'https://pay.kiwify.com.br/NTDQ74j' :
                  'https://pay.kiwify.com.br/4UR42Hr'
                } target="_blank" rel="noopener noreferrer" className={`w-full py-3 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 text-sm text-center block ${
                  plan.ctaVariant === 'primary' 
                    ? 'bg-oliva-vida hover:bg-oliva-vida-dark text-marfim shadow-lg hover:shadow-xl'
                    : index === 0 
                      ? 'bg-ceu-paz hover:bg-ceu-paz-dark text-carvao-suave'
                      : index === 1
                        ? 'bg-coral-acolhimento hover:bg-red-400 text-carvao-suave'
                        : 'bg-lavanda-esperanca hover:bg-purple-400 text-carvao-suave'
                }`}>
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="text-center mt-12">
          <div className="grid sm:grid-cols-3 gap-6 text-slate-600">
            <div>✅ PDF imediato</div>
            <div>✅ Pagamento seguro</div>
            <div>✅ Acesso por e-mail</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;