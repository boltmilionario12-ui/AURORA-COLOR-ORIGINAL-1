import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: 'É físico ou digital?',
      answer: 'São eBooks (PDF A4) prontos para imprimir. Você recebe o link de download imediatamente após a compra e pode imprimir quantas vezes quiser dentro da sua licença.'
    },
    {
      question: 'Quando recebo os volumes em pré-venda?',
      answer: 'O Volume 1 libera na hora da compra. O Volume 2 e a Edição Especial chegam por e-mail automaticamente na data de lançamento, além de qualquer atualização futura.'
    },
    {
      question: 'Posso usar na igreja/escola?',
      answer: 'Sim! Escolha o plano com a licença adequada ao seu uso: familiar (até 10 cópias), educacional (até 30 cópias por turma) ou licença igreja (até 200 cópias por ano).'
    },
    {
      question: 'Que idade recomendada?',
      answer: 'A partir de 3-4 anos (com ajuda dos pais) até adultos que amam colorir. Os traços são grossinhos, perfeitos para crianças, mas também relaxantes para adultos.'
    },
    {
      question: 'E se eu não gostar?',
      answer: 'Garantia de 7 dias - se não ficar satisfeito por qualquer motivo, devolvemos 100% do seu dinheiro, sem perguntas.'
    },
    {
      question: 'Quais versões bíblicas são usadas?',
      answer: 'Usamos as versões NTLH (Nova Tradução na Linguagem de Hoje) e NVT (Nova Versão Transformadora), com linguagem simples e acessível para crianças.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-areia-aconchego to-lavanda-esperanca/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-carvao-suave mb-6">
            Dúvidas{' '}
            <span className="bg-gradient-to-r from-green-600 to-red-500 bg-clip-text text-transparent">
              frequentes
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Tire suas dúvidas antes de começar sua jornada
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full bg-marfim rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-left border border-areia-aconchego"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-carvao-suave pr-4">{faq.question}</h3>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-oliva-vida flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-oliva-vida flex-shrink-0" />
                  )}
                </div>
              </button>
              
              {openFaq === index && (
                <div className="bg-marfim rounded-b-2xl px-6 pb-6 shadow-lg -mt-2 border border-areia-aconchego border-t-0">
                  <div className="pt-4 border-t border-areia-aconchego">
                    <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA after FAQ */}
        <div className="text-center mt-12">
          <a href="https://pay.kiwify.com.br/4UR42Hr" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-oliva-vida hover:bg-oliva-vida-dark text-marfim font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            Quero começar hoje
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;