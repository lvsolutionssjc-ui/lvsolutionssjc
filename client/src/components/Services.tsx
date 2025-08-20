import { motion } from "framer-motion";
import { Hammer, Building, Ruler, Target, Check } from "lucide-react";

const services = [
  {
    icon: Hammer,
    title: "Drywall",
    description: "Paredes e divisórias em gesso acartonado com acabamento perfeito e isolamento acústico.",
    features: ["Paredes divisórias", "Forros decorativos", "Isolamento acústico"],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    icon: Building,
    title: "Steel Frame",
    description: "Estruturas metálicas leves para construções rápidas e sustentáveis.",
    features: ["Estruturas metálicas", "Construção rápida", "Alta resistência"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    icon: Ruler,
    title: "Detalhes Lineares",
    description: "Acabamentos lineares e molduras para um visual sofisticado e moderno.",
    features: ["Molduras decorativas", "Acabamentos lineares", "Design personalizado"],
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    icon: Target,
    title: "Detalhes Pontuais",
    description: "Reparos específicos e detalhamentos pontuais com máxima precisão.",
    features: ["Reparos localizados", "Acabamentos especiais", "Soluções customizadas"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  }
];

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
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-primary-500/50 transition-all duration-300 transform hover:-translate-y-2"
              data-testid={`service-card-${service.title.toLowerCase().replace(' ', '-')}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 rounded-xl overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="text-primary-500 text-4xl mb-4">
                  <service.icon />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-50">{service.title}</h3>
                <p className="text-slate-300 mb-4">{service.description}</p>
                <ul className="text-sm text-slate-400 space-y-1">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 text-primary-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
