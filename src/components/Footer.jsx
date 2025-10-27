import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
const Footer = () => {
  const socialLinks = [{
    icon: Facebook,
    href: '#'
  }, {
    icon: Instagram,
    href: '#'
  }, {
    icon: Linkedin,
    href: '#'
  }];
  return <footer className="bg-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          {/* About */}
          <div className="space-y-4">
            <h4 className="font-bold text-2xl bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">Psicanálise & Bem-Estar</h4>
            <p className="text-gray-600">
              Transformando vidas através do autoconhecimento e cuidado com a saúde mental.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <p className="font-bold text-lg text-gray-800">Links Rápidos</p>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-600 hover:text-teal-600 transition">Sobre</a></li>
              <li><a href="#services" className="text-gray-600 hover:text-teal-600 transition">Serviços</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-teal-600 transition">Contato</a></li>
            </ul>
          </div>
          
          {/* Social */}
          <div className="space-y-4">
            <p className="font-bold text-lg text-gray-800">Siga-nos</p>
            <div className="flex justify-center md:justify-start gap-4">
              {socialLinks.map((link, index) => <motion.a key={index} href={link.href} whileHover={{
              scale: 1.2,
              rotate: 10
            }} className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-teal-100 hover:text-teal-600 transition">
                  <link.icon className="w-5 h-5" />
                </motion.a>)}
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Psicologia & Bem-Estar. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;