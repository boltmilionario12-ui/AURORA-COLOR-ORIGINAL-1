import React from 'react';
import { Star, Shield, Users, Quote } from 'lucide-react';

const SocialProof = () => {
  const testimonials = [
    {
      text: "Virou nosso momento sem telas depois do jantar.",
      author: "Mãe da Ana, 6 anos",
      rating: 5,
      avatar: "👩‍👧"
    },
    {
      text: "As crianças memorizam o versículo da página!",
      author: "Tia da EBD",
      rating: 5,
      avatar: "👩‍🏫"
    },
    {
      text: "Eu mesmo relaxo colorindo. Terapia barata e de Deus.",
      author: "Rogério, 34",
      rating: 5,
      avatar: "👨"
    }
  ];

  const stats = [
    { number: '500+', label: 'Famílias colorindo' },
    { number: '1200+', label: 'Páginas impressas' },
    { number: '98%', label: 'Satisfação' },
    { number: '7 dias', label: 'Garantia total' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-areia-aconchego to-lavanda-esperanca/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-carvao-suave mb-6">
            Por que as famílias estão{' '}
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              colorindo a Bíblia?
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Veja o que dizem quem já está transformando momentos em memórias
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-oliva-vida mb-2">{stat.number}</div>
              <div className="text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-marfim rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-lavanda-esperanca">
              <Quote className="w-8 h-8 text-lavanda-esperanca mb-4" />
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-mel-providencia fill-current" />
                ))}
              </div>
              
              <p className="text-slate-700 text-lg mb-6 font-medium">"{testimonial.text}"</p>
              
              <div className="flex items-center">
                <div className="text-3xl mr-3">{testimonial.avatar}</div>
                <div>
                  <div className="font-semibold text-carvao-suave">{testimonial.author}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex justify-center items-center space-x-8">
          <div className="flex items-center space-x-2 bg-ceu-paz text-carvao-suave px-6 py-3 rounded-full">
            <Shield className="w-6 h-6" />
            <span className="font-semibold">Satisfação 100%</span>
          </div>
          
          <div className="flex items-center space-x-2 bg-ceu-paz text-carvao-suave px-6 py-3 rounded-full">
            <Users className="w-6 h-6" />
            <span className="font-semibold">7 dias de garantia</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;