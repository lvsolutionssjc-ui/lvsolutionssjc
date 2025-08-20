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
            {/* Logo-shaped glow layers */}
            <div className="absolute inset-0 transform scale-110">
              <img 
                src={logoGif} 
                alt="" 
                className="h-80 w-auto opacity-40 blur-lg animate-pulse-glow"
                style={{
                  filter: "brightness(3) saturate(2) hue-rotate(10deg) blur(8px)"
                }}
              />
            </div>
            <div className="absolute inset-0 transform scale-120">
              <img 
                src={logoGif} 
                alt="" 
                className="h-80 w-auto opacity-20 blur-2xl animate-glow"
                style={{
                  filter: "brightness(4) saturate(3) hue-rotate(20deg) blur(16px)"
                }}
              />
            </div>
            <div className="absolute inset-0 transform scale-130">
              <img 
                src={logoGif} 
                alt="" 
                className="h-80 w-auto opacity-10 blur-3xl"
                style={{
                  filter: "brightness(5) saturate(4) hue-rotate(30deg) blur(24px)",
                  animation: "pulse-glow 3s ease-in-out infinite alternate"
                }}
              />
            </div>
            
            {/* Main logo */}
            <div className="relative z-10">
              <img 
                src={logoGif} 
                alt="LV Solutions Logo" 
                className="h-80 w-auto animate-float relative z-20"
                style={{
                  filter: "drop-shadow(0 0 30px rgba(249, 115, 22, 0.9)) drop-shadow(0 0 60px rgba(249, 115, 22, 0.6)) drop-shadow(0 0 100px rgba(249, 115, 22, 0.3))"
                }}
              />
            </div>
            
            {/* Animated particles around logo - adjusted for larger size */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-primary-400 rounded-full animate-ping opacity-50"
                  style={{
                    top: `${15 + (i * 10)}%`,
                    left: `${5 + (i * 12)}%`,
                    animationDelay: `${i * 0.7}s`,
                    animationDuration: '4s'
                  }}
                />
              ))}
              {/* Additional outer ring of particles */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={`outer-${i}`}
                  className="absolute w-1 h-1 bg-primary-300 rounded-full animate-ping opacity-30"
                  style={{
                    top: `${10 + (i * 15)}%`,
                    right: `${5 + (i * 8)}%`,
                    animationDelay: `${i * 0.8 + 2}s`,
                    animationDuration: '5s'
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
