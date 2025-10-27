import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, PlayCircle } from 'lucide-react';
const Testimonials = () => {
  const videoTestimonial = {
    name: 'Joana Lima',
    role: 'Paciente em Terapia Online',
    content: 'A terapia online foi um divisor de águas para mim. A flexibilidade e o conforto de fazer as sessões de casa me ajudaram a me sentir mais à vontade para me abrir e trabalhar minhas questões.',
    rating: 5,
    videoUrl: 'https://www.youtube.com/embed/Cl0afetLzco'
  };
  const textTestimonials = [{
    name: 'Maria Silva',
    role: 'Paciente desde 2022',
    content: 'A terapia mudou completamente minha perspectiva de vida. Aprendi a lidar com a ansiedade e hoje me sinto muito mais confiante e feliz.',
    rating: 5
  }, {
    name: 'João Santos',
    role: 'Paciente desde 2021',
    content: 'Profissionais extremamente qualificados e acolhedores. O ambiente é perfeito para se abrir e trabalhar questões profundas.',
    rating: 5
  }];
  return <section className="py-24 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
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
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider"></span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            <span className="bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">Depoimento dos Pacientes</span>
          </h2>
        </motion.div>

        {/* Video Testimonial Section */}
        <div className="grid lg:grid-cols-5 gap-8 mb-12">
            <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }} className="lg:col-span-3 bg-white rounded-3xl shadow-2xl overflow-hidden group">
                <div className="aspect-video relative">
                    <iframe className="absolute top-0 left-0 w-full h-full" src={`${videoTestimonial.videoUrl}?autoplay=0&controls=1&showinfo=0&rel=0`} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title="Depoimento em Vídeo"></iframe>
                     <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <PlayCircle className="w-20 h-20 text-white/80" />
                    </div>
                </div>
            </motion.div>
            <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-2xl flex flex-col justify-center">
                <Quote className="w-10 h-10 text-teal-200 mb-4" />
                <p className="text-gray-700 leading-relaxed italic mb-4 text-lg">"{videoTestimonial.content}"</p>
                <div className="flex gap-1 mb-4">
                  {[...Array(videoTestimonial.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <div>
                    <h4 className="font-bold text-gray-800 text-xl">{videoTestimonial.name}</h4>
                    <p className="text-sm text-gray-600">{videoTestimonial.role}</p>
                </div>
            </motion.div>
        </div>


        {/* Text Testimonials Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {textTestimonials.map((testimonial, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: index * 0.2
        }} whileHover={{
          y: -10
        }}>
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 h-full relative">
                <Quote className="absolute top-6 right-6 w-12 h-12 text-teal-100 opacity-70" />
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-teal-400 to-blue-500 flex-shrink-0">
                    <img class="w-full h-full object-cover" alt={testimonial.name} src="https://images.unsplash.com/photo-1681939282321-0f241f3c3b4e" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>

                <p className="text-gray-700 leading-relaxed italic">"{testimonial.content}"</p>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
export default Testimonials;