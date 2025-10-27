import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const CTA = () => {
  const handleContact = () => {
    window.open("https://wa.me/5561999812341", "_blank");
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-blue-600 to-purple-600" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYiaDJ2LTJoLTJ6bTAtNHYiaDJ2LTJoLTJ6bTAtNHYiaDJ2LTJoLTJ6bTAtNHYiaDJ2LTJoLTJ6bTAtNHYiaDJ2LTJoLTJ6bTAtNHYiaDJ2LTJoLTJ6bTAtNHYiaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Dê o Primeiro Passo
          </h2>
          <p className="text-xl text-teal-100 max-w-2xl mx-auto mb-8">
            Agende uma conversa inicial sem compromisso e descubra como podemos ajudar você a construir uma vida mais equilibrada e feliz.
          </p>
          
          <Button
            onClick={handleContact}
            size="lg"
            className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <Calendar className="mr-3 h-6 w-6" />
            Agendar Agora
          </Button>

          <div className="flex flex-wrap justify-center gap-8 mt-10 text-white">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-teal-200" />
              <span>+55 61 99981-2341</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-teal-200" />
              <span>institutobraziljust@gmail.com</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;