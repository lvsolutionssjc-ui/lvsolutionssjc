import { Calculator, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import logoGif from "@assets/LVLOGO_1755721165632.gif";
import v1Image from "@assets/v1_1755721912277.png";
import v2Image from "@assets/v2_1755721913741.png";

export default function Hero() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  
  // Array de imagens para simular vídeos (até recebermos os vídeos reais)
  const backgroundMedia = [
    {
      type: 'image',
      src: v1Image,
      alt: 'Profissional trabalhando com drywall'
    },
    {
      type: 'image', 
      src: v2Image,
      alt: 'Equipe instalando steel frame'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prev) => (prev + 1) % backgroundMedia.length);
    }, 5000); // Troca a cada 5 segundos

    return () => clearInterval(interval);
  }, [backgroundMedia.length]);

  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Media Carousel */}
      <div className="absolute inset-0 z-0">
        {backgroundMedia.map((media, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: index === currentVideoIndex ? 1 : 0,
              scale: index === currentVideoIndex ? 1.05 : 1
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            {media.type === 'video' ? (
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src={media.src} type="video/mp4" />
              </video>
            ) : (
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ 
                  backgroundImage: `url(${media.src})`,
                  backgroundPosition: 'center',
                  backgroundSize: 'cover'
                }}
              />
            )}
          </motion.div>
        ))}
        
        {/* Enhanced overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/80" />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, rgba(15, 23, 42, 0.3) 0%, rgba(15, 23, 42, 0.8) 100%)'
        }} />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo with Advanced Glow Effects */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            {/* Glow layers behind the logo */}
            <div className="absolute inset-0 transform scale-110">
              <div className="w-full h-full animate-pulse bg-gradient-radial from-primary-500/30 via-primary-500/20 to-transparent rounded-full blur-xl" />
            </div>
            <div className="absolute inset-0 transform scale-125">
              <div className="w-full h-full animate-glow bg-gradient-radial from-primary-400/20 via-primary-600/15 to-transparent rounded-full blur-2xl" />
            </div>
            
            {/* Main logo */}
            <div className="relative z-10">
              <img 
                src={logoGif} 
                alt="LV Solutions Logo" 
                className="h-32 w-auto animate-float relative z-20"
                style={{
                  filter: "drop-shadow(0 0 25px rgba(249, 115, 22, 0.8)) drop-shadow(0 0 50px rgba(249, 115, 22, 0.4)) drop-shadow(0 0 75px rgba(249, 115, 22, 0.2))"
                }}
              />
            </div>
            
            {/* Animated particles around logo */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-primary-400 rounded-full animate-ping opacity-40"
                  style={{
                    top: `${20 + (i * 15)}%`,
                    left: `${10 + (i * 20)}%`,
                    animationDelay: `${i * 0.5}s`,
                    animationDuration: '3s'
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-50 to-slate-300">
            Soluções em
          </span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
            Drywall & Steel Frame
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-slate-300 mb-8"
        >
          Transformamos seus projetos em realidade com qualidade e precisão profissional
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button 
            onClick={scrollToQuote}
            size="lg"
            className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 text-lg font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300 animate-glow"
            data-testid="hero-cta-button"
          >
            <Calculator className="mr-2 h-5 w-5" />
            Solicite seu Orçamento
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-400 animate-bounce"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
