
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Smile } from 'lucide-react'; // 'Award' icon removed

const Benefits = () => {
  const benefits = [
    {
      icon: Shield,
      title: 'Sigilo Garantido',
      description: 'Total confidencialidade em todas as sessões',
      stat: '100%'
    },
    {
      icon: Clock,
      title: 'Flexibilidade',
      description: 'Horários que se adaptam à sua rotina',
      stat: '24/7'
    },
    // The "Profissionais Certificados" block has been removed
    {
      icon: Smile,
      title: 'Satisfação',
      description: 'Taxa de satisfação dos nossos pacientes',
      stat: '98%'
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-blue-600 to-purple-600" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGllZAoiI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjA1Ij48cGF0aCBkPSJNMzYgMzR2Mi1oMnYtMmgtMnpNMzYgMzB2Mmgydi0yaC0yWk0zNiAyNnYySDM4di0ySDM2Wk0zNiAyMnYySDM4di0ySDM2Wk0zNiAxOHYySDM4di0ySDM2Wk0zNiAxNHYySDM4di0ySDM2Wk0zNiAxMHYySDM4di0ySDM2Wk0zNiA2djJIMzhWNmgtMnpNMzYgMnYySDM4VjJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-teal-200 font-semibold text-sm uppercase tracking-wider">Benefícios</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-white">
            Por Que Meus pacientes
            <br />
            <span className="text-teal-200">confiam em mim?</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"> {/* Changed to lg:grid-cols-3 as one item was removed */}
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center group"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{benefit.stat}</div>
                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-teal-100">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
