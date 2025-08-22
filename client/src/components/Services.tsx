import { motion } from "framer-motion";
import { Hammer, Building, Ruler, Target, Check } from "lucide-react";
import { useState, useEffect } from "react";
import drywallVideo from "@assets/drywallvideo1_1755832424697.mp4";
import frameVideo2 from "@assets/framevideo2_1755832424698.mp4";
import frameVideo3 from "@assets/framevideo3_1755832424692.mp4";
import v1Image from "@assets/v1_1755721912277.png";
import v2Image from "@assets/v2_1755721913741.png";

const services = [
  {
    icon: Hammer,
    title: "Drywall",
    description: "Paredes e divisórias em gesso acartonado com acabamento perfeito e isolamento acústico.",
    features: ["Paredes divisórias", "Forros decorativos", "Isolamento acústico"],
    backgroundMedia: [
      { type: 'video', src: drywallVideo },
      { type: 'image', src: v1Image }
    ],
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    icon: Building,
    title: "Steel Frame",
    description: "Estruturas metálicas leves para construções rápidas e sustentáveis.",
    features: ["Estruturas metálicas", "Construção rápida", "Alta resistência"],
    backgroundMedia: [
      { type: 'video', src: frameVideo2 },
      { type: 'video', src: frameVideo3 },
      { type: 'image', src: v2Image }
    ],
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    icon: Ruler,
    title: "Detalhes Lineares",
    description: "Acabamentos lineares e molduras para um visual sofisticado e moderno.",
    features: ["Molduras decorativas", "Acabamentos lineares", "Design personalizado"],
    backgroundMedia: [
      { type: 'image', src: v1Image },
      { type: 'video', src: drywallVideo },
      { type: 'image', src: v2Image }
    ],
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    icon: Target,
    title: "Detalhes Pontuais",
    description: "Reparos específicos e detalhamentos pontuais com máxima precisão.",
    features: ["Reparos localizados", "Acabamentos especiais", "Soluções customizadas"],
    backgroundMedia: [
      { type: 'video', src: frameVideo3 },
      { type: 'image', src: v2Image },
      { type: 'image', src: v1Image }
    ],
    color: "from-orange-500/20 to-red-500/20"
  }
];

function ServiceCard({ service, index }: { service: any; index: number }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % service.backgroundMedia.length);
    }, 6000 + (index * 1500)); // Diferentes tempos para cada card, mais longo para permitir animações

    return () => clearInterval(interval);
  }, [service.backgroundMedia.length, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-primary-500/50 transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
      data-testid={`service-card-${service.title.toLowerCase().replace(' ', '-')}`}
    >
      {/* Dynamic Background Images */}
      <div className="absolute inset-0 rounded-xl overflow-hidden">
        {service.backgroundMedia.map((media: any, mediaIndex: number) => (
          <motion.div
            key={mediaIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: mediaIndex === currentImageIndex ? 0.4 : 0,
            }}
            transition={{ duration: 2, ease: "easeInOut" }}
          >
            {media.type === 'video' ? (
              <video
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  transform: mediaIndex === currentImageIndex ? 'scale(1.05)' : 'scale(1)'
                }}
              >
                <source src={media.src} type="video/mp4" />
              </video>
            ) : (
              <div 
                className={`w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ${
                  mediaIndex === currentImageIndex 
                    ? (mediaIndex + index) % 2 === 0 
                      ? 'animate-ken-burns-1' 
                      : 'animate-ken-burns-2'
                    : ''
                }`}
                style={{ 
                  backgroundImage: `url(${media.src})`,
                  backgroundSize: '115%',
                  backgroundPosition: 'center center'
                }}
              />
            )}
          </motion.div>
        ))}
        
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${service.color} group-hover:opacity-60 transition-opacity duration-300`} />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="text-primary-500 text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
          <service.icon />
        </div>
        <h3 className="text-xl font-bold mb-3 text-slate-50 group-hover:text-primary-300 transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-slate-300 mb-4 group-hover:text-slate-200 transition-colors duration-300">
          {service.description}
        </p>
        <ul className="text-sm text-slate-400 space-y-1">
          {service.features.map((feature: string, featureIndex: number) => (
            <li key={featureIndex} className="flex items-center group-hover:text-slate-300 transition-colors duration-300">
              <Check className="h-4 w-4 text-primary-500 mr-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        
        {/* Image indicators */}
        <div className="flex justify-center mt-4 space-x-2">
          {service.backgroundMedia.map((_: string, mediaIndex: number) => (
            <div
              key={mediaIndex}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                mediaIndex === currentImageIndex 
                  ? 'bg-primary-500 scale-125' 
                  : 'bg-slate-600 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-50 to-primary-400">
              Nossos Serviços
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Oferecemos soluções completas em construção a seco com a mais alta qualidade e tecnologia
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
