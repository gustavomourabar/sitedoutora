
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 transform -skew-y-3 origin-top-left" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Sobre Mim</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Por Que Escolher
            <span className="bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent"> Meu Atendimento?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Ofereço um ambiente profissional e acolhedor, onde você pode explorar seus sentimentos e encontrar caminhos para o bem-estar emocional.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 md:order-1"
          >
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
            <img className="rounded-3xl shadow-2xl w-full h-auto object-cover relative z-10 transform hover:scale-105 transition-transform duration-500" alt="Profissional de psicologia em atendimento"  src="https://images.unsplash.com/photo-1675270714610-11a5cadcc7b3" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 md:order-2"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
              Acolhimento, Ética e
              <span className="text-teal-600"> Resultados Comprovados</span>
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Minha abordagem terapêutica é baseada em evidências e adaptada às suas necessidades individuais. Crio um espaço seguro para você se expressar, entender suas emoções e desenvolver estratégias eficazes para lidar com os desafios da vida.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Trabalhamos juntos para promover seu autoconhecimento, resiliência e bem-estar duradouro, com foco em uma vida mais plena e significativa.
            </p>
            <button className="bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              <a href="https://wa.me/5561999812341" target="_blank" rel="noopener noreferrer">
                Agende Sua Consulta
              </a>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
