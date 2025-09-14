import React from 'react';
import { Heart, Mail, Shield, RefreshCcw } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-carvao-suave text-slate-300 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo/Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-marfim">
              🎨 Colorir a Bíblia
            </div>
            <p className="text-sm">
              Aproximando famílias através da fé, criatividade e momentos especiais.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-marfim mb-4">Produto</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-ceu-paz transition-colors">Volume 1</a></li>
              <li><a href="#" className="hover:text-ceu-paz transition-colors">Trilogia Completa</a></li>
              <li><a href="#" className="hover:text-ceu-paz transition-colors">Licença Igreja</a></li>
              <li><a href="#" className="hover:text-ceu-paz transition-colors">Páginas Grátis</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-marfim mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-ceu-paz transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-ceu-paz transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-ceu-paz transition-colors">Garantia</a></li>
              <li><a href="#" className="hover:text-ceu-paz transition-colors">Termos de Uso</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-marfim mb-4">Contato</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contato@colorir-biblia.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Trust badges */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-oliva-vida" />
                <span>7 dias de garantia</span>
              </div>
              <div className="flex items-center space-x-2">
                <RefreshCcw className="w-4 h-4 text-ceu-paz" />
                <span>Download imediato</span>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-sm text-center">
              <p>© 2025 Colorir a Bíblia. Feito com <Heart className="inline w-4 h-4 text-coral-acolhimento" /> para famílias.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;