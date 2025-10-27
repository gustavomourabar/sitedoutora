
import React from 'react';
import { motion } from 'framer-motion';
import { User, Users as UsersIcon, Baby, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
const Services = () => {
  const services = [{
    icon: User,
    title: 'Terapia Individual',
    description: 'Sessões personalizadas para trabalhar questões pessoais, ansiedade, depressão e autoconhecimento.',
    features: ['Atendimento online ou presencial', 'Horários flexíveis', 'Sigilo profissional'],
    gradient: 'from-teal-500 to-cyan-500'
  }, {
    icon: UsersIcon,
    title: 'Terapia de Casal',
    description: 'Fortaleça seu relacionamento através de comunicação efetiva e resolução de conflitos.',
    features: ['Melhoria da comunicação', 'Resolução de conflitos', 'Fortalecimento do vínculo'],
    gradient: 'from-purple-500 to-pink-500'
  }, {
    icon: Baby,
    title: 'Terapia Infantil',
    description: 'Apoio especializado para crianças e adolescentes em desenvolvimento emocional.',
    features: ['Acolhimento', 'Escuta sensível', 'Segurança para pais e crianças'],
    gradient: 'from-orange-500 to-yellow-500'
  }, {
    icon: Briefcase,
    title: 'Psicologia Organizacional',
    description: 'Consultoria para empresas focada em bem-estar e produtividade dos colaboradores.',
    features: ['Avaliação de clima', 'Gestão de estresse', 'Desenvolvimento de equipes'],
    gradient: 'from-blue-500 to-indigo-500'
  }];
  const handleServiceClick = () => {
    window.open("https://wa.me/5561999812341", "_blank");
  };
  return <section className="py-24 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-teal-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Nossos Serviços</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Como Posso
            <span className="bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent"> Ajudar Você?</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: index * 0.1
        }} className="group">
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-3 mb-6 flex-grow">
                  {service.features.map((feature, idx) => <li key={idx} className="flex items-center text-gray-700">
                      <span className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full mr-3`} />
                      {feature}
                    </li>)}
                </ul>

                <Button onClick={handleServiceClick} className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white rounded-full py-6 transition-all duration-300 transform hover:scale-105`}>
                  Agendar Consulta
                </Button>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
export default Services;
